import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-chromium';

const portfolio = new URL('../index.html', import.meta.url);
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

async function openReader(t, hash, options) {
  const page = await browser.newPage(options);
  t.after(() => page.close());
  await page.goto(new URL(hash, portfolio).href);
  return page;
}

async function expectContact(page) {
  await page.waitForFunction(() => location.hash === '#contact' &&
    document.querySelector('#finale-contact-card[open] img')?.naturalWidth > 0,
    null, { timeout: 15000 });
  const card = page.locator('#finale-contact-card');
  const originalQR = await page.locator('#interview-contact-content')
    .evaluate(template => template.content.querySelector('img').getAttribute('src'));
  assert.equal(await card.locator('img').getAttribute('src'), originalQR);
  const box = await card.locator('img').boundingBox();
  assert.ok(box && box.y >= 0 && box.y + box.height <= page.viewportSize().height);
  assert.equal(await page.locator('#finale-resume').getAttribute('aria-expanded'), 'true');
}

test('a short wheel stroke scrubs the pinned AIGC curtain in either direction', async t => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  t.after(() => page.close());
  // Match ordinary static hosts, including the local preview which ignores Range requests.
  await page.route('http://portfolio.test/**', async route => {
    const path = new URL(route.request().url()).pathname;
    await route.fulfill({ path: fileURLToPath(new URL('.' + path, portfolio)) });
  });
  await page.goto('http://portfolio.test/index.html#cinema');
  const film = page.locator('#ai #cinema video');
  assert.equal(await page.locator('#cinema #contact').count(), 1, 'credits share the theater stage');
  const initial = await film.boundingBox();
  const start = await page.locator('#theater').evaluate(el => el.scrollTop);
  await page.mouse.move(640, 480);
  await page.mouse.wheel(0, 72);
  await page.waitForFunction(() => {
    const v = document.querySelector('#cinema video');
    return v.paused && !v.seeking && v.currentTime > .05 && v.currentTime < v.duration - .05;
  }, null, { timeout: 4000 });
  const middle = await film.evaluate(v => v.currentTime);
  await page.waitForTimeout(300);
  assert.equal(await film.evaluate(v => v.currentTime), middle);
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);
  assert.ok(Math.abs((await film.boundingBox()).y - initial.y) < 2);
  await page.mouse.wheel(0, 155);
  await expectContact(page);
  assert.ok(await page.locator('#theater').evaluate((el, start) => el.scrollTop - start <= 228, start));
  assert.ok(Math.abs((await film.boundingBox()).y - initial.y) < 2);
  await page.mouse.wheel(0, -125);
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open);
  await page.mouse.wheel(0, -67);
  await page.waitForFunction(middle => {
    const v = document.querySelector('#cinema video');
    return !v.seeking && v.currentTime < middle && v.paused;
  }, middle);
});

test('contact links land at the original QR on the same stage and Back returns to the workflow', async t => {
  const page = await openReader(t, '#ai-prototype', { viewport: { width: 390, height: 844 }, hasTouch: true });
  await page.evaluate(() => { location.hash = 'contact'; });
  await expectContact(page);
  assert.equal(await page.locator('#ai-prototype').evaluate(el => el.nextElementSibling.id), 'cinema');
  assert.equal(await page.locator('#cinema #finale-contact-card').count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);
  await page.locator('#finale-resume').tap();
  await expectContact(page);
  await page.goBack();
  assert.equal(new URL(page.url()).hash, '#ai-prototype');
});

test('the credits QR closes after two seconds and stays open when reopened by hand', async t => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  t.after(() => page.close());
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto(new URL('#contact', portfolio).href);
  const card = page.locator('#finale-contact-card');
  const trigger = page.locator('#finale-resume');
  assert.equal(await card.isVisible(), true);
  await page.clock.fastForward(1999);
  assert.equal(await card.isVisible(), true);
  await page.clock.fastForward(1);
  assert.equal(await card.isVisible(), false, 'the entry preview expires at two seconds');
  await trigger.tap();
  await page.clock.fastForward(2500);
  assert.equal(await card.isVisible(), true, 'a visitor can keep the QR open to scan');
});

for (const viewport of [{ width: 740, height: 360 }, { width: 320, height: 480 }]) {
  test('the entire credits card fits a ' + viewport.width + ' × ' + viewport.height + ' stage', async t => {
    const page = await openReader(t, '#contact', { viewport });
    await expectContact(page);
    const header = await page.locator('#site-header').boundingBox();
    for (const selector of ['#contact-title', '#finale-resume', '#contact .finale-contact-copy']) {
      const box = await page.locator(selector).boundingBox();
      assert.ok(box && box.y >= header.height - 1 && box.y + box.height <= viewport.height + 1, selector);
    }
  });
}

test('reduced motion opens the QR with no film download', async t => {
  const page = await openReader(t, '#cinema', { reducedMotion: 'reduce' });
  await expectContact(page);
  assert.equal(await page.locator('#cinema video').evaluate(video => video.currentSrc), '');
});

test('each published project cover uses its own artwork in the shelf and directory', async t => {
  const page = await openReader(t, '#projects');
  const covers = await page.evaluate(() => window.playroomCaseGroups.flatMap(group => group.works.map(work => work.cover)));
  const hashes = await Promise.all(covers.map(async path =>
    createHash('sha256').update(await readFile(new URL(path, portfolio))).digest('hex')));
  assert.equal(new Set(hashes).size, covers.length, 'a page overlay must never be captured as multiple project covers');
});
