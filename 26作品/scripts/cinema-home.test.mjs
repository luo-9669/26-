import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-chromium';

const portfolio = new URL('../index.html', import.meta.url);
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

test('opening the site lands directly at the original door', async t => {
  const page = await browser.newPage();
  t.after(() => page.close());
  await page.goto(portfolio.href);
  assert.equal(await page.locator('#intro .story-line').first().isVisible(), true);
  assert.equal(await page.locator('#pages').evaluate(el => !el.inert), true);
  assert.equal(await page.evaluate(() => !!document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('#intro')), true);
});

test('returning home from the AIGC credits goes directly to the door', async t => {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, hasTouch: true, reducedMotion: 'reduce' });
  t.after(() => page.close());
  await page.goto(new URL('#contact', portfolio).href);
  await page.locator('#contact .ai-home-link').tap();
  await page.waitForFunction(() => !document.querySelector('#pages').inert && document.querySelector('#theater').hidden);
  assert.ok(await page.locator('#intro .story-line').first().isVisible());
});
