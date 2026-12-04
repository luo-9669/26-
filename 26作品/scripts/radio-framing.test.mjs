import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright-chromium';

const root = new URL('../', import.meta.url);

async function openRoom(t, pageOptions) {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage(pageOptions);
  await page.route('http://portfolio.test/**', route => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({ path: fileURLToPath(new URL('.' + pathname, root)) });
  });
  await page.goto('http://portfolio.test/index.html#projects');
  return page;
}

test('the desk, door and both directions of playback use the same 16:9 desktop framing', async t => {
  const page = await openRoom(t);
  for (const [width, height, expected] of [[2560, 1440, 1920], [1920, 1080, 1920], [1920, 950, 1920], [1920, 918, 1920], [1440, 900, 1600], [1280, 720, 1280]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const { geometry, shotErrors } = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const stage = box('#camera'), origin = box('#stage'), art = box('.radio-player');
      const intro = document.querySelector('#intro');
      intro.setAttribute('data-exiting', '');
      document.body.dataset.radioReturn = 'playing';
      const shotErrors = ['.radio-door-poster', '#radio-door', '#radio-passage', '#radio-return'].map(selector => {
        const shot = box(selector);
        return [shot.x - (stage.x - origin.x), shot.y - (stage.y - origin.y), shot.width - stage.width, shot.height - stage.height];
      });
      intro.removeAttribute('data-exiting');
      delete document.body.dataset.radioReturn;
      return { geometry: [stage.x, stage.y, stage.width, stage.height, art.width / art.height, art.x - stage.x, art.y - stage.y], shotErrors };
    });
    const target = [(width - expected) / 2, (height - expected * 9 / 16) / 2, expected, expected * 9 / 16,
      1440 / 932, expected * 76 / 1592, (expected * 9 / 16 - expected * 932 / 1592) / 2];
    geometry.forEach((value, i) => {
      if (i === 1 && width === 1920 && height < 1080) {
        assert.ok(value > target[i] + 8 && value <= .51, `${width} × ${height} needs more headroom than the center crop`);
        return;
      }
      // Scrolling to the shelf can round its fractional page offset to a device pixel.
      const tolerance = [0, 1, 5, 6].includes(i) ? .51 : .05;
      assert.ok(Math.abs(value - target[i]) < tolerance,
        `${width}px, measurement ${i} was ${value}, expected ${target[i]}`);
    });
    assert.ok(shotErrors.flat().every(error => Math.abs(error) < .05), `film and desk crops diverge at ${width} × ${height}`);
  }
});

test('the four prints in the film meet the same prints in the live desk photograph', async t => {
  const page = await openRoom(t);
  const result = await page.evaluate(async () => {
    document.documentElement.dataset.siteMode = 'work';
    const player = document.querySelector('.radio-player');
    const photos = ['::before', '::after'].map(part => getComputedStyle(player, part).backgroundImage)
      .filter(value => value !== 'none');
    if (photos.length !== 1) return { photoCount: photos.length };
    const photo = new Image();
    photo.src = photos[0].match(/^url\("(.*)"\)$/)[1];
    await photo.decode();
    const clip = document.createElement('video');
    const loaded = new Promise(resolve => clip.addEventListener('loadeddata', resolve, { once: true }));
    clip.src = URL.createObjectURL(await (await fetch(document.querySelector('#radio-door').dataset.src)).blob());
    await loaded;
    const seeked = new Promise(resolve => clip.addEventListener('seeked', resolve, { once: true }));
    clip.currentTime = 6.5;
    await seeked;
    // A centered 16:9 crop displays the middle 895.5 units of the 1592 × 932 photograph.
    const canvas = document.createElement('canvas');
    canvas.width = 796;
    canvas.height = 448;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingQuality = 'high';
    const prints = [[131, 185, 72, 86], [198, 79, 65, 77], [579, 51, 57, 71], [633, 168, 50, 63]];
    // Average small patches so chroma subsampling in the MP4 does not count as a displaced frame.
    const swatch = document.createElement('canvas');
    swatch.width = 16;
    swatch.height = 20;
    const sample = swatch.getContext('2d', { willReadFrequently: true });
    sample.imageSmoothingQuality = 'high';
    const readPrints = () => prints.map(rect => {
      sample.drawImage(canvas, ...rect, 0, 0, swatch.width, swatch.height);
      return sample.getImageData(0, 0, swatch.width, swatch.height).data;
    });
    ctx.drawImage(photo, 0, (canvas.height - 466) / 2, 796, 466);
    const reference = readPrints();
    ctx.drawImage(clip, 0, 0, 796, 796 * 9 / 16);
    const errors = readPrints().map((data, index) => {
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += Math.abs(data[i] - reference[index][i]);
      return sum / (data.length / 4 * 3);
    });
    URL.revokeObjectURL(clip.src);
    return { photoCount: photos.length, errors };
  });
  assert.equal(result.photoCount, 1, 'the room must load one complete photograph');
  for (const [i, error] of result.errors.entries()) {
    assert.ok(error < 4, `print ${i + 1} shifts at the handoff (${error.toFixed(1)} RGB levels)`);
  }
});

test('cartridges keep their exposed covers, legible labels and hit areas below the navigation', async t => {
  const page = await openRoom(t);
  for (const [width, height] of [[1920, 918], [1920, 950], [1920, 1080], [1920, 900], [1920, 1200], [1440, 900], [1440, 768], [1280, 720]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const { frame, headerBottom, racks } = await page.evaluate(() => {
      const frame = document.querySelector('#camera').getBoundingClientRect().toJSON();
      const headerBottom = document.querySelector('#site-header').getBoundingClientRect().bottom;
      const racks = [...document.querySelectorAll('.cartridge-rack')].map(rack => {
        const face = rack.querySelector('.rack-face').getBoundingClientRect();
        const cards = [...rack.querySelectorAll('.cart:enabled')].map(card => {
          const hit = card.getBoundingClientRect(), art = card.querySelector('img').getBoundingClientRect();
          const underPointer = document.elementFromPoint(hit.x + hit.width / 2, hit.y + hit.height / 2);
          return { width: art.width, height: art.height, top: art.top, hitHeight: hit.height, reachable: card.contains(underPointer) };
        });
        return { labelHeight: face.height, labelTop: face.top, cards };
      });
      return { frame, headerBottom, racks };
    });
    const size = `${width} × ${height}`;
    assert.ok(frame.left <= .51 && frame.top <= .51 && frame.right >= width - .51 && frame.bottom >= height - .51,
      `${size} has an uncovered edge: ${JSON.stringify(frame)}`);
    assert.ok(Math.abs(frame.width / frame.height - 16 / 9) < .0001);
    for (const { labelHeight, labelTop, cards } of racks) {
      const front = cards[0];
      // The label may cover the lower cartridge shell, but the artwork above it must stay visible and clickable.
      assert.ok(labelTop - front.top > front.height * .60 && front.hitHeight > front.height * .60,
        `${size} exposes only ${front.hitHeight.toFixed(1)}px of the ${front.height.toFixed(1)}px front cartridge`);
      assert.ok(labelHeight >= front.width * .20 && labelHeight >= 22, `${size} compresses the rack label to ${labelHeight}px`);
      for (const card of cards) {
        assert.ok(card.top >= headerBottom - .51 && card.reachable, `${size} puts a cartridge under the header`);
        assert.ok(card.hitHeight >= card.width * .065, `${size} leaves too little space to pick a back cartridge`);
      }
    }
  }
});

test('the deeper touch stack keeps a tappable strip on each cartridge in a short desktop window', async t => {
  const page = await openRoom(t, { hasTouch: true });
  for (const [width, height] of [[1920, 918], [1280, 720], [960, 540]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const blocked = await page.locator('.rack-cards .cart').evaluateAll(cards => cards.filter(card => {
      const { x, y, width, height } = card.getBoundingClientRect();
      return !card.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    }).map(card => card.getAttribute('aria-label')));
    assert.deepEqual(blocked, [], `${width} × ${height} hides touch targets`);
  }
});

test('a preloaded return shot fades in once from the live desk', async t => {
  const page = await openRoom(t);
  await page.waitForFunction(() => {
    const film = document.querySelector('#radio-return');
    return film.readyState >= 3 && !film.seeking;
  });
  const { initial, opacity } = await page.evaluate(() => new Promise(resolve => {
    const film = document.querySelector('#radio-return');
    const overlay = film.parentElement;
    const opacity = [];
    const observer = new MutationObserver(() => {
      if (!document.body.hasAttribute('data-radio-return')) return;
      observer.disconnect();
      const initial = Number(getComputedStyle(film).opacity);
      function sample() {
        opacity.push(Number(getComputedStyle(film).opacity) * Number(getComputedStyle(overlay).opacity));
        if (film.currentTime > 7.3) resolve({ initial, opacity });
        else requestAnimationFrame(sample);
      }
      sample();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-radio-return'] });
    document.querySelector('#nav-about').click();
  }));
  assert.equal(initial, 0);
  assert.ok(opacity.at(-1) > .95);
  assert.ok(opacity.every((value, i) => !i || value >= opacity[i - 1] - .001));
});

test('the return keeps edges legible through each camera cut', async t => {
  const page = await openRoom(t);
  const softest = await page.evaluate(async () => {
    const clip = document.createElement('video');
    const ready = new Promise(resolve => clip.addEventListener('loadeddata', resolve, { once: true }));
    const movie = await fetch(document.querySelector('#radio-door').dataset.src);
    clip.src = URL.createObjectURL(await movie.blob());
    await ready;
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 270;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let minimum = { frame: 0, edge: Infinity };
    for (let frame = 457; frame <= 639; frame += 3) {
      const sought = new Promise(resolve => clip.addEventListener('seeked', resolve, { once: true }));
      clip.currentTime = (frame + .5) / 60;
      await sought;
      ctx.drawImage(clip, 0, 0, canvas.width, canvas.height);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let sum = 0;
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 1; x < canvas.width; x++) {
          const i = 4 * (y * canvas.width + x);
          sum += Math.abs(.213 * (pixels[i] - pixels[i - 4]) +
            .715 * (pixels[i + 1] - pixels[i - 3]) + .072 * (pixels[i + 2] - pixels[i - 2]));
        }
      }
      const edge = sum / ((canvas.width - 1) * canvas.height);
      if (edge < minimum.edge) minimum = { frame, edge };
    }
    URL.revokeObjectURL(clip.src);
    return minimum;
  });
  assert.ok(softest.edge > .34,
    `horizontal detail drops to ${softest.edge.toFixed(2)} at frame ${softest.frame}`);
});

test('the return shows a single character and carries the lit home door through the close', async t => {
  const page = await openRoom(t);
  const result = await page.evaluate(async () => {
    const src = document.querySelector('#radio-door').dataset.src;
    const clip = document.createElement('video');
    const ready = new Promise(resolve => clip.addEventListener('loadeddata', resolve, { once: true }));
    clip.src = URL.createObjectURL(await (await fetch(src)).blob());
    await ready;
    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 108;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    async function draw(frame) {
      const arrived = new Promise(resolve => clip.addEventListener('seeked', resolve, { once: true }));
      clip.currentTime = (frame + .5) / 60;
      await arrived;
      ctx.drawImage(clip, 0, 0, canvas.width, canvas.height);
    }
    let previous, peak = 0;
    for (let frame = 634; frame <= 648; frame++) {
      await draw(frame);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      if (previous) {
        let sum = 0;
        for (let i = 0; i < pixels.length; i++) sum += Math.abs(pixels[i] - previous[i]);
        peak = Math.max(peak, sum / (canvas.width * canvas.height * 3));
      }
      previous = pixels;
    }
    canvas.width = 384;
    canvas.height = 216;
    await draw(652);
    const leftWall = () => ctx.getImageData(62, 135, 64, 65).data;
    const clearWall = leftWall();
    let maxShoulder = 0, leastCheek = 75;
    for (let frame = 630; frame <= 651; frame++) {
      await draw(frame);
      // Track the cheeks below the hair through the exterior shot, including the blink.
      const progress = (frame - 630) / 21;
      const cheek = ctx.getImageData(Math.round(184 + 7 * progress), Math.round(39 - 6 * progress), 15, 5).data;
      let visible = 0;
      for (let i = 0; i < cheek.length; i += 4) {
        if (cheek[i] > 40 && cheek[i] - cheek[i + 1] > 10 && cheek[i] - cheek[i + 2] > 6) visible++;
      }
      leastCheek = Math.min(leastCheek, visible);
      const wall = leftWall();
      const blueDifference = [];
      for (let i = 2; i < wall.length; i += 4) blueDifference.push(Math.abs(wall[i] - clearWall[i]));
      blueDifference.sort((a, b) => a - b);
      maxShoulder = Math.max(maxShoulder, blueDifference[Math.floor(blueDifference.length * .9)]);
    }
    canvas.width = 960;
    canvas.height = 540;
    function meanBlue(x, y, width, height) {
      const pixels = ctx.getImageData(x, y, width, height).data;
      let sum = 0;
      for (let i = 2; i < pixels.length; i += 4) sum += pixels[i];
      return sum / (width * height);
    }
    await draw(0);
    const home = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const homePanel = Math.min(meanBlue(377, 217, 12, 6), meanBlue(580, 217, 12, 6));
    const panels = [];
    // Follow the two exposed lengths of moulding above the sill as the camera pulls back.
    for (const [frame, sillY, left, right] of [[700, 339, 366, 605], [704, 312, 367, 604], [710, 280, 374, 596], [718, 247, 381, 589]]) {
      await draw(frame);
      panels.push(Math.min(meanBlue(left - 6, sillY - 17, 12, 6), meanBlue(right - 6, sillY - 17, 12, 6)));
    }
    await draw(704);
    // The seam is visible between the swinging hand and hip, and occluded by the coat.
    const gap = meanBlue(532, 311, 6, 3), coat = meanBlue(485, 311, 10, 3);
    await draw(725);
    const closed = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let error = 0;
    for (let i = 0; i < home.length; i++) error += Math.abs(closed[i] - home[i]);
    URL.revokeObjectURL(clip.src);
    return { peak, maxShoulder, leastCheek, homePanel, panels, gap, coat, poseError: error / (canvas.width * canvas.height * 3) };
  });
  assert.ok(result.peak < 9, `doorway jumps ${result.peak.toFixed(1)} RGB levels in one frame`);
  assert.ok(result.leastCheek > 55, 'the approaching face must be visible in every exterior pose');
  assert.ok(result.maxShoulder < 16, `a second shoulder shows through the doorway (${result.maxShoulder} blue levels)`);
  assert.ok(Math.min(...result.panels) > result.homePanel * .72, 'a dark patch interrupts the lower door panel');
  assert.ok(result.gap > 150 && result.coat < 80, 'the doorway light must follow the moving silhouette');
  assert.ok(result.poseError < 1.3, 'the closed shot should meet the homepage on the same pose');
});
