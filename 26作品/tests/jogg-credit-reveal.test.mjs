import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from 'playwright-chromium';

const campaign = new URL('../jogg-black-friday.html', import.meta.url).href;

test('pricing cards use the yearly boost arrow and show their purchase actions as static labels', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.goto(campaign);
    await page.locator('#spin').click();
    await page.locator('#claim').click();

    for (const [period, paidPlans] of [['yearly', 3], ['monthly', 2]]) {
      await page.locator('#' + period).click();
      const badges = page.locator('.boost-badge:visible');
      assert.equal(await badges.count(), paidPlans);
      const arrows = badges.locator('img[src$="/yearly-credit-arrow.svg"][alt=""]');
      assert.equal(await arrows.count(), paidPlans);
      await arrows.evaluateAll(images => Promise.all(images.map(image => image.decode())));

      const labels = page.locator('#plans .plan-action');
      assert.equal(await labels.count(), paidPlans + 2);
      for (const label of await labels.all()) {
        await label.click();
        assert.equal(await page.locator('body').getAttribute('data-screen'), 'pricing');
        assert.equal(await label.evaluate(element => element.tabIndex), -1);
      }
    }
  } finally {
    await browser.close();
  }
});

test('the lottery and reward backdrops cover the home navigation rail', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 441, height: 424 }, reducedMotion: 'reduce' });
    await page.goto(campaign);
    const rail = await page.locator('.home-rail').boundingBox();
    // Sample white space on each side of the rail, just below the banner and above both dialogs.
    const pixelAt = x => page.screenshot({ clip: { x, y: Math.ceil(rail.y) + 3, width: 1, height: 1 } });
    const railX = Math.ceil(rail.x) + 2;
    const shadedPage = await pixelAt(Math.ceil(rail.x + rail.width) + 2);
    assert.deepEqual(await pixelAt(railX), shadedPage, 'lottery backdrop');

    await page.locator('#spin').click();
    await page.locator('#reward').waitFor();
    assert.deepEqual(await pixelAt(railX), shadedPage, 'reward backdrop');
    await page.getByRole('button', { name: 'Close reward' }).click();
    assert.notDeepEqual(await pixelAt(railX), shadedPage, 'closing restores the rail');
    await page.locator('.rail-offer').click();
    assert.equal(await page.locator('#reward').isVisible(), true);
  } finally {
    await browser.close();
  }
});

test('claiming a boost spotlights the paid credits, rolls to double size and fires ribbons once', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 441, height: 424 }, reducedMotion: 'no-preference' });
    await page.clock.install({ time: new Date('2026-11-20T12:00:00Z') });
    await page.clock.pauseAt(new Date('2026-11-20T12:00:01Z'));
    await page.goto(campaign);
    await page.locator('#spin').click();
    await page.locator('#sectors').evaluate(wheel => wheel.getAnimations()[0].finish());
    await page.locator('#claim').click();

    const shade = page.locator('#credit-shade');
    const starter = page.locator('.plan[data-kind="starter"]');
    const minutes = starter.locator('.usage > span').first();
    assert.match(await minutes.textContent(), /1,440 min/);
    await page.clock.runFor(160);
    const opacity = await shade.evaluate(el => +getComputedStyle(el).opacity);
    assert.ok(opacity > 0 && opacity < 1);
    await page.clock.runFor(480);
    assert.equal(await shade.evaluate(el => +getComputedStyle(el).opacity), 1);
    const digit = starter.locator('.credit-track').first();
    const position = await digit.evaluate(el => el.style.transform);
    await page.clock.runFor(400);
    assert.notEqual(await digit.evaluate(el => el.style.transform), position);

    await page.clock.runFor(748);
    const scale = await starter.locator('.credit-reels').evaluate(el =>
      parseFloat(getComputedStyle(el).fontSize) / parseFloat(getComputedStyle(el.parentElement).fontSize));
    assert.ok(scale >= 1.99);
    assert.match(await minutes.textContent(), /2,160 min/);
    await page.clock.runFor(112);
    const ribbons = page.locator('#credit-ribbons');
    const painted = await ribbons.evaluate(canvas => canvas.getContext('2d')
      .getImageData(0, 0, canvas.width, canvas.height).data.some((value, index) => index % 4 === 3 && value));
    assert.ok(painted);
    await page.clock.runFor(900);
    assert.equal(await shade.isVisible(), false);
    assert.equal(await ribbons.isVisible(), false);
    assert.equal(await starter.locator('.credit-box strong').textContent(), '216,000');

    await page.locator('.pricing-close').click();
    await page.locator('.home-banner').click();
    await page.locator('#claim').click();
    assert.equal(await shade.isVisible(), false);
  } finally {
    await browser.close();
  }
});
