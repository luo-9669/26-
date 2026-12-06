import { createHash } from 'node:crypto';
import { access, mkdir, readdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-chromium';

const output = 'dist/case-covers';

async function saveImage(id, extension, bytes) {
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  const path = `${output}/${id}-${hash}.${extension}`;
  const temporary = path + '.' + process.pid + '.tmp';
  await writeFile(temporary, bytes);
  await rename(temporary, path);
  return path;
}

// Runs in Chromium. Print the cover over the shell's entire paper label.
async function printCartridge({ shell, cover }) {
  async function load(src) {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image;
  }
  const [frame, art] = await Promise.all([load(shell), load(cover)]);
  const canvas = document.createElement('canvas');
  canvas.width = 522;
  canvas.height = 336;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(frame, 0, 0, 261, 168);
  const x = 22, y = 8, width = 228, height = 120;
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  // Opaque artwork underneath the feathered edges also covers the original colour swatch.
  ctx.drawImage(art, x, y, width, height);
  const scale = Math.min(width / art.width, height / art.height);
  const w = art.width * scale, h = art.height * scale;
  const left = x + (width - w) / 2, top = y + (height - h) / 2;
  // Sample inside the page corners and extend the edges along the unfilled axis.
  const sideMargins = width / art.width > height / art.height;
  ctx.filter = 'blur(8px)';
  if (sideMargins) {
    const edge = Math.floor(art.width * .045);
    ctx.drawImage(art, edge, 0, 1, art.height, x - 12, y - 12, width / 2 + 24, height + 24);
    ctx.drawImage(art, art.width - 1 - edge, 0, 1, art.height, x + width / 2 - 12, y - 12, width / 2 + 24, height + 24);
  } else {
    const edge = Math.floor(art.height * .055);
    ctx.drawImage(art, 0, edge, art.width, 1, x - 12, y - 12, width + 24, height / 2 + 24);
    ctx.drawImage(art, 0, art.height - 1 - edge, art.width, 1, x - 12, y + height / 2 - 12, width + 24, height / 2 + 24);
  }
  ctx.filter = 'none';
  const print = new OffscreenCanvas(Math.max(1, Math.round(w * 2)), Math.max(1, Math.round(h * 2)));
  const ink = print.getContext('2d');
  ink.drawImage(art, 0, 0, print.width, print.height);
  const fade = ink.createLinearGradient(0, 0, sideMargins ? print.width : 0, sideMargins ? 0 : print.height);
  fade.addColorStop(0, 'transparent');
  fade.addColorStop(.055, '#000');
  fade.addColorStop(.945, '#000');
  fade.addColorStop(1, 'transparent');
  ink.globalCompositeOperation = 'destination-in';
  ink.fillStyle = fade;
  ink.fillRect(0, 0, print.width, print.height);
  ctx.beginPath();
  ctx.roundRect(left, top, w, h, { x: w * .05, y: h * .08 });
  ctx.clip();
  ctx.drawImage(print, left, top, w, h);
  return canvas.toDataURL('image/webp', .94).split(',')[1];
}

export async function renderCaseCovers(works) {
  await mkdir(output, { recursive: true });
  const activeFiles = new Set();
  let executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  if (!executablePath) {
    for (const candidate of [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
    ]) {
      try { await access(candidate); executablePath = candidate; break; } catch {}
    }
  }
  const browser = await chromium.launch(executablePath ? { executablePath } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, reducedMotion: 'reduce' });
    // Use the real reader and styles, including on a clean build with no previous catalog.
    await page.route('**/dist/portfolio-cases.js*', route => route.fulfill({
      contentType: 'application/javascript', body: 'window.playroomCaseGroups = [];',
    }));
    await page.goto(pathToFileURL(resolve('index.html')).href);
    // An element screenshot includes any overlapping UI. Isolate the reader while printing its covers.
    await page.addStyleTag({ content: 'body > :not(#theater), #projectSwitch { display: none !important; }' });
    for (const work of works) {
      const deviceScreen = await page.evaluate(work => {
        const article = caseArticle(work);
        reader.replaceChildren(article);
        theater.hidden = false;
        theater.scrollTop = 0;
        return article.querySelector('img[data-directory-screen]')?.getAttribute('src');
      }, work);
      if (deviceScreen) work.deviceScreen = deviceScreen;
      const firstCover = page.locator('#recapReader [data-case-cover]').first();
      await firstCover.evaluate(async element => {
        const images = element.matches('img') ? [element] : [...element.querySelectorAll('img')];
        images.forEach(image => { image.loading = 'eager'; });
        await Promise.all(images.map(image => image.decode()));
        await document.fonts.ready;
      });
      const cover = await firstCover.screenshot({ type: 'jpeg', quality: 93, animations: 'disabled' });
      const shell = await readFile(`assets/recaps/portrait/${work.id}-front.png`);
      const front = await page.evaluate(printCartridge, {
        shell: 'data:image/png;base64,' + shell.toString('base64'),
        cover: 'data:image/jpeg;base64,' + cover.toString('base64'),
      });
      work.cover = await saveImage(work.id, 'jpg', cover);
      work.front = await saveImage(work.id + '-front', 'webp', Buffer.from(front, 'base64'));
      activeFiles.add(work.cover);
      activeFiles.add(work.front);
    }
    const managedIds = works.map(work => work.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const managedFile = new RegExp(`^(?:${managedIds})(?:-front)?-[a-f0-9]{12}\\.(?:jpg|webp)$`);
    for (const name of await readdir(output)) {
      if (managedFile.test(name) && !activeFiles.has(`${output}/${name}`)) {
        await unlink(`${output}/${name}`);
      }
    }
  } finally {
    await browser.close();
  }
}
