import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright-chromium';

const root = new URL('../', import.meta.url);

async function openPortfolio(t, { hash = 'about', delayEntry, ...options } = {}) {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  t.after(() => browser.close());
  const page = await browser.newPage(options);
  await page.route('http://portfolio.test/**', async route => {
    const { pathname } = new URL(route.request().url());
    if (pathname.endsWith('/radio-entry-web.mp4')) await delayEntry;
    return route.fulfill({ path: fileURLToPath(new URL('.' + pathname, root)) });
  });
  await page.goto('http://portfolio.test/index.html#' + hash);
  return page;
}

test('the actual encoded opening, held preview, desk and return frames meet their page stills', async t => {
  const page = await openPortfolio(t, { hash: 'projects' });
  const errors = await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 216;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    function pixels(source) {
      ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
      return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    }
    async function film(id) {
      const clip = document.createElement('video');
      const loaded = new Promise((resolve, reject) => {
        clip.onloadeddata = resolve;
        clip.onerror = reject;
      });
      clip.src = URL.createObjectURL(await (await fetch(document.getElementById(id).dataset.src)).blob());
      await loaded;
      return async time => {
        if (time === 'tail') time = clip.duration - .5 / 24;
        if (time === 0) time = .5 / 24;
        if (clip.currentTime !== time) {
          const seeked = new Promise(resolve => { clip.onseeked = resolve; });
          clip.currentTime = time;
          await seeked;
        }
        return pixels(clip);
      };
    }
    async function still(selector, pseudo) {
      const image = new Image();
      const css = getComputedStyle(document.querySelector(selector), pseudo).backgroundImage;
      image.src = css.match(/^url\("(.*)"\)$/)[1];
      await image.decode();
      return pixels(image);
    }
    function distance(a, b) {
      let sum = 0;
      for (let i = 0; i < a.length; i++) sum += Math.abs(a[i] - b[i]);
      return sum / (canvas.width * canvas.height * 3);
    }
    const enter = await film('radio-door'), exit = await film('radio-return');
    const door = await still('.radio-door-poster'), ajar = await still('.radio-door-poster', '::after');
    const desk = await still('#room', '::before');
    return {
      door: distance(await enter(0), door),
      ajar: distance(await enter(14.5 / 24), ajar),
      entryDesk: distance(await enter('tail'), desk),
      exitDesk: distance(await exit(0), desk),
      home: distance(await exit('tail'), door),
      deskCut: distance(await enter('tail'), await exit(0)),
      homeCut: distance(await exit('tail'), await enter(0)),
    };
  });
  for (const [join, error] of Object.entries(errors)) {
    assert.ok(error < 3, join + ' shifts by ' + error.toFixed(2) + ' RGB levels');
  }
});

test('a slow first load, a second visit and navigation from the intro all play through', async t => {
  let release;
  const delayEntry = new Promise(resolve => { release = resolve; });
  const page = await openPortfolio(t, { delayEntry });
  await page.waitForSelector('#intro[data-awaiting-scroll]', { state: 'attached' });
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.radio-door-poster'), '::after').opacity === '1');
  await page.keyboard.press('ArrowDown');
  await page.waitForSelector('#intro[data-exiting]', { state: 'attached' });
  assert.equal(await page.locator('#radio-door').getAttribute('data-ready'), null);
  assert.equal(await page.locator('.radio-door-poster').evaluate(el => getComputedStyle(el, '::after').opacity), '1');
  release();

  for (const viaNav of [false, true]) {
    if (viaNav) await page.locator('#nav-projects').click();
    await page.waitForFunction(() => {
      const intro = document.querySelector('#intro'), film = document.querySelector('#radio-door');
      return intro.hasAttribute('data-exiting') && !film.paused && !film.muted && film.webkitAudioDecodedByteCount > 0
        && film.currentTime > .6 && film.currentTime < 2;
    });
    await page.waitForFunction(() => location.hash === '#projects' && !document.querySelector('#shelf').inert);
    await page.locator('#nav-about').click();
    await page.waitForFunction(() => {
      const film = document.querySelector('#radio-return');
      return film.currentTime > .8 && !film.muted && film.webkitAudioDecodedByteCount > 0 &&
        Number(getComputedStyle(document.querySelector('.radio-return-shot')).opacity) > .99;
    });
    await page.waitForFunction(() => !document.body.hasAttribute('data-radio-return'));
    const home = await page.evaluate(() => ({
      scroll: document.querySelector('#pages').scrollTop,
      time: document.querySelector('#radio-door').currentTime,
      locked: document.querySelector('#stage').inert,
    }));
    assert.equal(home.scroll, 0);
    assert.ok(home.time < 1 / 24);
    assert.equal(home.locked, false);
  }
});

test('a blocked audible return keeps playing and regains sound on an ordinary page click', async t => {
  const page = await openPortfolio(t, { hash: 'projects' });
  const film = page.locator('#radio-return');
  await film.evaluate(clip => {
    const play = clip.play.bind(clip);
    let first = true;
    clip.play = () => {
      if (first && !clip.muted) {
        first = false;
        return Promise.reject(new DOMException('User activation required', 'NotAllowedError'));
      }
      return play();
    };
  });
  await page.locator('#nav-about').click();
  await page.waitForFunction(() => {
    const clip = document.querySelector('#radio-return');
    return clip.muted && !clip.paused && clip.currentTime > .25;
  });
  const before = await film.evaluate(clip => clip.currentTime);
  assert.equal(await page.getByRole('button', { name: '开启原声', includeHidden: true }).count(), 0);
  await page.mouse.click(15, 300);
  await page.waitForFunction(time => {
    const clip = document.querySelector('#radio-return');
    return !clip.muted && !clip.paused && clip.currentTime > time && clip.webkitAudioDecodedByteCount > 0;
  }, before);
  await page.locator('#nav-about').click();
  assert.ok(await film.evaluate(clip => clip.paused));
});

test('fast diagonal scrolling cannot expose the desk before the door opens', async t => {
  const page = await openPortfolio(t, { reducedMotion: 'reduce' });
  await page.mouse.move(300, 330);
  const wheelSeen = page.evaluate(() => new Promise(resolve => {
    window.addEventListener('wheel', () => requestAnimationFrame(() => requestAnimationFrame(resolve)), { once: true });
  }));
  await page.mouse.wheel(2400, 2100);
  await wheelSeen;
  assert.equal(await page.locator('#pages').evaluate(el => el.scrollTop), 0);
  assert.ok(await page.locator('#shelf').evaluate(el => el.getBoundingClientRect().top >= innerHeight));
});

test('reduced motion lands immediately on the same desk and home stills', async t => {
  const page = await openPortfolio(t, { reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  await page.locator('#mobile-nav-toggle').click();
  await page.locator('#nav-projects').click();
  assert.equal(await page.locator('#room').evaluate(el => getComputedStyle(el, '::before').backgroundImage.includes('radio-desk-still.webp')), true);
  assert.equal(await page.locator('#radio-door').getAttribute('src'), null);
  await page.locator('#mobile-nav-toggle').click();
  await page.locator('#nav-about').click();
  assert.equal(await page.locator('#pages').evaluate(el => el.scrollTop), 0);
  assert.equal(await page.locator('body').getAttribute('data-radio-return'), null);
});

test('activating either destination tab twice skips its film and releases the desk', async t => {
  const page = await openPortfolio(t);
  for (const [tab, hash, running, landed] of [
    ['#nav-projects', '#projects', '#intro[data-exiting]', '#shelf'],
    ['#nav-about', '#about', 'body[data-radio-return]', '#intro'],
  ]) {
    const length = await page.evaluate(() => history.length);
    await page.locator(tab).click();
    assert.equal(await page.locator(running).count(), 1);
    await page.locator(tab).click();
    assert.equal(await page.locator(running).count(), 0);
    assert.deepEqual(await page.evaluate(landed => ({
      hash: location.hash,
      unlocked: !document.querySelector('#shelf').inert && !document.querySelector('#stage').inert,
      atDestination: Math.abs(document.querySelector('#pages').scrollTop - document.querySelector(landed).offsetTop) < 1,
      length: history.length,
      stopped: document.querySelector('#radio-door').paused && document.querySelector('#radio-return').paused,
    }), landed), { hash, unlocked: true, atDestination: true, length: length + 1, stopped: true });
  }
});

test('all three directory buttons open the right category with a cartridge mounted', async t => {
  const page = await openPortfolio(t, { hash: 'projects', viewport: { width: 1440, height: 800 } });
  await page.locator('.cartridge-rack .cart').first().click();
  await page.waitForSelector('body[data-phase="viewing"]', { state: 'attached' });
  await page.mouse.wheel(0, -220);
  await page.waitForSelector('body[data-phase="ready"]', { state: 'attached' });
  for (const [i, slug] of ['chanjing', 'jogg', 'chanquanquan'].entries()) {
    const toggle = page.locator('.rack-directory-toggle').nth(i);
    assert.ok(await toggle.isVisible());
    await toggle.click();
    assert.equal(await page.locator('#directory-categories [aria-current]').getAttribute('aria-controls'), 'directory-' + slug);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#project-directory', { state: 'hidden' });
    assert.ok(await page.locator('#mountedCart').isVisible());
  }
  await page.locator('#nav-about').click();
  assert.equal(await page.locator('body[data-radio-return]').count(), 1);
});
