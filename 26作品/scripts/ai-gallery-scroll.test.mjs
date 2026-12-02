import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-chromium';

const portfolio = new URL('../index.html', import.meta.url);
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

async function open(t, options, fragment = '#ai') {
  const page = await browser.newPage(options);
  t.after(() => page.close());
  await page.goto(new URL(fragment, portfolio).href);
  await page.waitForSelector('#theater:visible');
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function scrollEntry(page, fraction) {
  await page.evaluate(async amount => {
    const theater = document.getElementById('theater');
    const first = document.getElementById('ai').getBoundingClientRect().top;
    const full = document.getElementById('ai-gallery').getBoundingClientRect().top;
    theater.scrollBy({ top: first - theater.getBoundingClientRect().top + (full - first) * amount, behavior: 'instant' });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, fraction);
}

function snapshot(page) {
  return page.evaluate(() => {
    const stage = document.querySelector('.ai-gallery-pin');
    const stack = document.getElementById('ai-showcase');
    const photo = stack.querySelector('.ai-showcase-art img');
    const wall = stage.querySelector('.ai-wall-focus img');
    const bounds = node => {
      const { x, y, width, height } = node.getBoundingClientRect();
      return [x, y, width, height];
    };
    return {
      stage: bounds(stage), room: bounds(document.getElementById('theater')),
      print: bounds(photo), wall: bounds(wall), sameImage: photo.currentSrc === wall.currentSrc,
      crop: getComputedStyle(photo).objectPosition, wallCrop: getComputedStyle(wall).objectPosition,
      opacity: Number(getComputedStyle(stack).opacity), interactive: !stack.inert,
      visible: getComputedStyle(stack).visibility === 'visible',
    };
  });
}

function sameBounds(a, b) {
  a.forEach((n, i) => assert.ok(Math.abs(n - b[i]) < 1, `bounds differ: ${a} and ${b}`));
}

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`the AIGC print fills the pinned gallery and scrolls back at ${viewport.width}px`, async t => {
    const page = await open(t, { viewport });
    const start = await snapshot(page);
    assert.ok(start.interactive && start.visible);
    await scrollEntry(page, .48);
    const halfway = await snapshot(page);
    sameBounds(halfway.stage, halfway.room);
    assert.ok(halfway.print[2] > start.print[2] && halfway.print[2] < halfway.room[2]);

    await scrollEntry(page, .985);
    const edge = await snapshot(page);
    assert.ok(edge.visible && edge.sameImage);
    sameBounds(edge.print, edge.room);
    assert.equal(edge.crop, edge.wallCrop);
    await scrollEntry(page, 1);
    const full = await snapshot(page);
    assert.equal(full.visible, false);
    sameBounds(full.wall, edge.print);

    await scrollEntry(page, 2.1);
    assert.ok((await snapshot(page)).wall[2] < full.wall[2]);
    await scrollEntry(page, .48);
    sameBounds((await snapshot(page)).print, halfway.print);
    await scrollEntry(page, 0);
    const back = await snapshot(page);
    sameBounds(back.print, start.print);
    assert.ok(back.interactive && back.visible);

    await scrollEntry(page, .48);
    await page.setViewportSize({ width: viewport.width - 40, height: viewport.height - 28 });
    await page.waitForFunction(() => {
      const top = document.getElementById('theater').getBoundingClientRect().top;
      const first = document.getElementById('ai').getBoundingClientRect().top;
      const full = document.getElementById('ai-gallery').getBoundingClientRect().top;
      return Math.abs((top - first) / (full - first) - .48) < .005;
    }, null, { timeout: 3500 });
  });
}

test('reduced motion dissolves the stack in place, and the gallery fragment opens directly', async t => {
  const page = await open(t, { reducedMotion: 'reduce' }, '#ai-gallery');
  await page.waitForFunction(() => document.getElementById('ai-showcase').inert);
  assert.equal((await snapshot(page)).visible, false);
  await scrollEntry(page, 0);
  const start = await snapshot(page);
  await scrollEntry(page, .5);
  const mid = await snapshot(page);
  sameBounds(mid.print, start.print);
  sameBounds(mid.stage, mid.room);
  assert.ok(mid.opacity > .2 && mid.opacity < .8);
});
