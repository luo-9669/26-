import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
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

// Runs in Chromium. The original 261 × 168 cartridge supplies the shell and
// printed labels. Replace every pixel in its illustration window with the cover.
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
  const x = 22, y = 23, width = 228, height = 73;
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.fillStyle = '#f7ead8';
  ctx.fillRect(x, y, width, height);
  const scale = Math.min(width / art.width, height / art.height);
  const w = art.width * scale, h = art.height * scale;
  const left = x + (width - w) / 2, top = y + (height - h) / 2;
  // Extend the edge colours under the matte while keeping the lettering and
  // composition of the first page at their original proportions.
  ctx.filter = 'blur(12px)';
  ctx.drawImage(art, 0, 0, 1, art.height, x - 12, y - 12, width / 2 + 24, height + 24);
  ctx.drawImage(art, art.width - 1, 0, 1, art.height, x + width / 2 - 12, y - 12, width / 2 + 24, height + 24);
  ctx.filter = 'none';
  ctx.drawImage(art, left, top, w, h);
  return canvas.toDataURL('image/webp', .94).split(',')[1];
}

export async function renderCaseCovers(works) {
  await mkdir(output, { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, reducedMotion: 'reduce' });
    // Use the real reader and styles, including on a clean build with no previous catalog.
    await page.route('**/dist/portfolio-cases.js*', route => route.fulfill({
      contentType: 'application/javascript', body: 'window.playroomCaseGroups = [];',
    }));
    await page.goto(pathToFileURL(resolve('index.html')).href);
    await page.addStyleTag({ content: '#site-header, #projectSwitch { display: none !important; }' });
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
    }
  } finally {
    await browser.close();
  }
}
