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

test('the header opens the invitation and QR, and the avatar opens the résumé from the finale', async t => {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, hasTouch: true, reducedMotion: 'reduce' });
  t.after(() => page.close());
  await page.goto(new URL('#home', portfolio).href);
  await page.locator('#mobile-nav-toggle').tap();
  await page.locator('#nav-resume').tap();
  await page.waitForFunction(() => location.hash === '#contact' && !document.querySelector('#contact').inert, null, { timeout: 4000 });
  assert.equal(await page.locator('#resume-dialog').isVisible(), false);
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);
  assert.equal(await page.locator('#contact').getByRole('link', { name: /回到首页/ }).count(), 0);
  await page.locator('#finale-resume').tap();
  assert.ok(await page.locator('#finale-contact-card').isVisible());
  await page.getByRole('link', { name: /查看黄清文的简历/ }).tap();
  const sheet = page.locator('#resume-sheet');
  const resume = sheet.frameLocator('iframe');
  await resume.getByRole('heading', { name: '个人介绍' }).waitFor();
  for (const name of ['“明日之星”', 'AI马拉松']) {
    await resume.getByRole('link', { name }).tap();
    const preview = resume.locator('.jogg-preview:modal');
    await preview.getByRole('img', { name: /获奖/ }).waitFor();
    await preview.getByRole('button', { name: '关闭全屏预览' }).tap();
    await preview.waitFor({ state: 'hidden' });
  }
  assert.ok(await resume.getByRole('img', { name: '明日之星奖杯和马拉松获奖证书' }).isVisible());
  await resume.getByRole('button', { name: '关闭简历' }).tap();
  await sheet.waitFor({ state: 'hidden' });
  assert.equal(new URL(page.url()).hash, '#contact');
  await page.locator('#mobile-nav-toggle').tap();
  await page.locator('#nav-about').tap();
  await page.waitForFunction(() => !document.querySelector('#pages').inert && document.querySelector('#theater').hidden);
  assert.ok(await page.locator('#intro .story-line').first().isVisible());
});
