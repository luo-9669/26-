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

test('the header opens the invitation, its main button opens the QR, and the brand returns home', async t => {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, hasTouch: true, reducedMotion: 'reduce' });
  t.after(() => page.close());
  await page.goto(new URL('#home', portfolio).href);
  await page.locator('#nav-resume').tap();
  await page.waitForFunction(() => location.hash === '#contact' && !document.querySelector('#contact').inert, null, { timeout: 4000 });
  assert.equal(await page.locator('#resume-dialog').isVisible(), false);
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);
  assert.equal(await page.locator('#contact').getByRole('link', { name: /回到首页/ }).count(), 0);
  await page.locator('#finale-resume').tap();
  assert.ok(await page.locator('#finale-contact-card').isVisible());
  await page.locator('#site-header .brand').tap();
  await page.waitForFunction(() => !document.querySelector('#pages').inert && document.querySelector('#theater').hidden);
  assert.ok(await page.locator('#intro .story-line').first().isVisible());
});
