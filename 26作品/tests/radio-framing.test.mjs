import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright-chromium';

const root = new URL('../', import.meta.url);

async function openRoom(t, pageOptions) {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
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
      const shotErrors = ['.radio-door-poster', '#radio-door', '#radio-return'].map(selector => {
        const shot = box(selector);
        return [shot.x - (stage.x - origin.x), shot.y - (stage.y - origin.y), shot.width - stage.width, shot.height - stage.height];
      });
      intro.removeAttribute('data-exiting');
      delete document.body.dataset.radioReturn;
      return { geometry: [stage.x, stage.y, stage.width, stage.height, art.width / art.height, art.x - stage.x, art.y - stage.y], shotErrors };
    });
    const target = [(width - expected) / 2, (height - expected * 9 / 16) / 2, expected, expected * 9 / 16,
      16 / 9, 0, 0];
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
        const fontSize = getComputedStyle(rack.querySelector('.rack-category')).fontSize;
        return { labelHeight: face.height, labelTop: face.top, fontSize, cards };
      });
      return { frame, headerBottom, racks };
    });
    const size = `${width} × ${height}`;
    assert.ok(frame.left <= .51 && frame.top <= .51 && frame.right >= width - .51 && frame.bottom >= height - .51,
      `${size} has an uncovered edge: ${JSON.stringify(frame)}`);
    assert.ok(Math.abs(frame.width / frame.height - 16 / 9) < .0001);
    for (const { labelHeight, labelTop, fontSize, cards } of racks) {
      const front = cards[0];
      const exposed = labelTop - front.top;
      assert.equal(fontSize, '14px');
      assert.ok(Math.abs(labelTop + labelHeight - frame.top - frame.height * .165) < 1, `${size} misses the shelf ledge`);
      assert.ok(exposed >= front.height * .20 && exposed <= front.height * .47, `${size} exposes ${exposed}px of the cover`);
      assert.ok(Math.abs(front.hitHeight - exposed) < 1, `${size} exposes an unclickable strip`);
      assert.ok(labelHeight >= front.width * .20 && labelHeight >= 22, `${size} compresses the rack label to ${labelHeight}px`);
      for (const card of cards) {
        assert.ok(card.top >= headerBottom - .51 && card.reachable, `${size} puts a cartridge under the header`);
        assert.ok(card.hitHeight >= card.width * .065, `${size} leaves too little space to pick a back cartridge`);
      }
    }
  }
});

test('all category and project names fit on one line as the rack resizes', async t => {
  const page = await openRoom(t, { hasTouch: true });
  for (const [width, height] of [[1920, 918], [1440, 786], [1280, 720], [960, 540], [740, 375], [390, 844], [320, 568], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await page.locator('#shelf').evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'start' }));
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const clipped = await page.locator('.rack-name > span').evaluateAll(labels => labels.filter(label => {
      const text = document.createRange();
      text.selectNodeContents(label);
      const available = label.parentElement.getBoundingClientRect();
      const bounds = text.getBoundingClientRect();
      return text.getClientRects().length !== 1 || bounds.width > available.width + .5 ||
        bounds.height > available.height + .5 || parseFloat(getComputedStyle(label).fontSize) > 14;
    }).map(label => label.textContent));
    assert.deepEqual(clipped, [], `${width} × ${height} clips a rack label`);
    const blocked = await page.locator('.rack-cards .cart, .rack-directory-toggle').evaluateAll(cards => cards.filter(card => {
      const { x, y, width, height } = card.getBoundingClientRect();
      return !card.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    }).map(card => card.getAttribute('aria-label')));
    assert.deepEqual(blocked, [], `${width} × ${height} hides touch targets`);
  }
});
