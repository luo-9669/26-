import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-chromium';

const portfolio = new URL('../index.html', import.meta.url);
const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

async function open(t, hash, options) {
  const page = await browser.newPage(options);
  t.after(() => page.close());
  await page.goto(new URL(hash, portfolio).href);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function drag(page, x, fromY, toY) {
  const input = await page.context().newCDPSession(page);
  try {
    await input.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: fromY }] });
    for (let step = 1; step <= 5; step++) {
      const y = Math.round(fromY + (toY - fromY) * step / 5);
      await input.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
    }
    await input.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } finally {
    await input.detach();
  }
}

test('the mobile intro follows a finger forward and backward before opening the door', async t => {
  const page = await open(t, '#about', phone);
  await page.evaluate(() => setAutoplay(false));
  const position = () => page.locator('#pages').evaluate(el => el.scrollTop);
  const before = await position();
  await drag(page, 155, 575, 355);
  const forward = await position();
  assert.ok(forward >= before + 200, 'the 220px forward drag moves the story with the finger');
  await drag(page, 155, 355, 520);
  assert.ok(await position() <= forward - 150);
  assert.equal(await page.locator('#intro[data-exiting]').count(), 0);
});

test('a vertical swipe on the mobile project shelf opens the first case', async t => {
  const page = await open(t, '#projects', { ...phone, reducedMotion: 'reduce' });
  await drag(page, 155, 575, 425);
  await page.waitForSelector('body[data-phase="viewing"]', { state: 'attached', timeout: 4500 });
  assert.ok(await page.locator('#recapReader > :first-child').isVisible());
});

for (const mobile of [false, true]) {
  test('workflow chat hands scrolling back to the reader at its edge on ' + (mobile ? 'touch' : 'wheel'), async t => {
    const page = await open(t, '#ai-prototype', { ...(mobile ? phone : {}), reducedMotion: 'reduce' });
    const paper = page.locator('.wf-paper');
    await paper.evaluate(el => {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      el.scrollTop = 0;
    });
    const reader = page.locator('#theater');
    const getTop = () => reader.evaluate(el => el.scrollTop);
    const outer = await getTop();
    async function scrollDown() {
      const rect = await paper.boundingBox();
      const x = Math.round(rect.x + rect.width / 2);
      const y = Math.round(rect.y + rect.height / 2);
      if (mobile) await drag(page, x, y + 45, y - 45);
      else {
        await page.mouse.move(x, y);
        await page.mouse.wheel(0, 90);
      }
    }
    await scrollDown();
    await page.waitForFunction(() => document.querySelector('.wf-paper').scrollTop > 10);
    assert.equal(await getTop(), outer);
    await paper.evaluate(el => { el.scrollTop = el.scrollHeight; });
    await scrollDown();
    await page.waitForFunction(start => document.querySelector('#theater').scrollTop > start + 10, outer, { timeout: 2000 });
  });
}
