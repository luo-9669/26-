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

async function cinemaStops(page) {
  return page.evaluate(() => {
    const scroller = document.querySelector('#theater');
    const scene = document.querySelector('#cinema');
    const top = Math.round(scroller.scrollTop + scene.getBoundingClientRect().top - scroller.getBoundingClientRect().top);
    const end = top + scene.offsetHeight - scene.querySelector('.cinema-stage').offsetHeight;
    return { top, wide: end - parseFloat(getComputedStyle(scene).getPropertyValue('--curtain-travel')), end };
  });
}

async function scrollReaderTo(page, top) {
  await page.locator('#theater').evaluate((el, y) => { el.scrollTop = y; }, top);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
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

test('a cinema wheel movement takes about 600 ms and can reverse mid-scroll', async t => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  t.after(() => page.close());
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto(new URL('#cinema', portfolio).href);
  await page.clock.runFor(32);
  await page.mouse.move(640, 480);
  const scrollTop = () => page.locator('#theater').evaluate(el => el.scrollTop);
  const start = await scrollTop();

  await page.mouse.wheel(0, 160);
  await page.clock.runFor(300);
  const middle = await scrollTop();
  assert.ok(middle > start && middle < start + 160, 'the camera is moving at 300 ms');
  await page.clock.runFor(212);
  const late = await scrollTop();
  assert.ok(late > middle && late < start + 160, 'the movement continues past 500 ms');
  await page.clock.runFor(112);
  assert.equal(await scrollTop(), start + 160);

  await page.mouse.wheel(0, 96);
  await page.clock.runFor(160);
  const turningPoint = await scrollTop();
  assert.ok(turningPoint > start + 160 && turningPoint < start + 256);
  await page.mouse.wheel(0, -32);
  await page.clock.runFor(160);
  assert.ok(await scrollTop() < turningPoint, 'reversing the wheel interrupts the forward movement');
  await page.clock.runFor(464);
  assert.equal(await scrollTop(), turningPoint - 32);
});

test('dimming lights keeps a single first-frame image of all five dolls', async t => {
  const page = await openReader(t, '#cinema', { viewport: { width: 1440, height: 932 } });
  await page.waitForFunction(() => document.querySelector('.finale-video').readyState >= 2);
  await page.locator('.finale-footage img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
  const scroller = page.locator('#theater');
  const { wide: start } = await cinemaStops(page);
  await scrollReaderTo(page, start);
  const cast = { x: 55, y: 450, width: 1325, height: 445 };
  const captureCast = () => page.screenshot({ clip: cast });
  const lit = await captureCast();
  await scroller.evaluate((el, y) => { el.scrollTop = y + 160; }, start);
  await page.waitForFunction(() => Math.abs(+document.querySelector('.cinema-stage').style.getPropertyValue('--house-light') - .5) < .005);
  const dimmed = await captureCast();
  assert.ok(!lit.equals(dimmed), 'the cast lighting changes with the curtain');
  // Removing both underlying videos must leave every foreground pixel intact mid-curtain.
  await page.addStyleTag({ content: '.finale-video, .finale-reverse-video { visibility: hidden !important; }' });
  const withoutVideo = await captureCast();
  assert.ok(dimmed.equals(withoutVideo), 'a second pose leaked through the opening frame');
});

test('closing the curtain starts the credits and cast together, and scrolling temporarily speeds up the film', async t => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  t.after(() => page.close());
  let releaseCast;
  const castDownload = new Promise(resolve => { releaseCast = resolve; });
  // Match ordinary static hosts, including the local preview which ignores Range requests.
  await page.route('http://portfolio.test/**', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path.endsWith('/cinema-turn.mp4')) await castDownload;
    await route.fulfill({ path: fileURLToPath(new URL('.' + path, portfolio)) });
  });
  await page.goto('http://portfolio.test/index.html#cinema', { waitUntil: 'domcontentloaded' });
  const film = page.locator('#cinema .cinema-shot video');
  assert.equal(await page.locator('#cinema #contact').count(), 1, 'credits share the theater stage');
  const backdrop = page.locator('#cinema .finale-video');
  const { wide: start } = await cinemaStops(page);
  await scrollReaderTo(page, start);
  const composition = await page.locator('.finale-composition').boundingBox();
  const initial = await film.boundingBox();
  assert.equal((await film.getAttribute('data-src')).split('?')[0], 'assets/story/cinema-projection.mp4');
  assert.ok(Math.abs(initial.width / composition.width - 1036 / 1440) < .002);
  assert.ok(Math.abs((initial.y - composition.y) / composition.height - 45 / 932) < .002);
  async function expectProjectionAligned() {
    const screen = await film.boundingBox();
    const scene = await page.locator('.finale-composition').boundingBox();
    assert.equal(screen.width, initial.width, 'the curtain stays at the same scale');
    assert.ok(Math.abs((screen.y - scene.y) - (initial.y - composition.y)) < 1,
      'the projection follows the cinema during the curtain pan');
  }
  await page.waitForTimeout(250);
  assert.deepEqual(await backdrop.evaluate(v => [v.paused, v.currentTime]), [true, 0], 'enter on the first frame');
  const shade = page.locator('.finale-house-shade');
  const lights = () => page.locator('.cinema-stage').evaluate(el => Number(el.style.getPropertyValue('--house-light')));
  assert.deepEqual(await shade.evaluate(el => {
    const paint = getComputedStyle(el);
    return [paint.backgroundColor, paint.mixBlendMode];
  }), ['rgb(63, 30, 124)', 'soft-light']);
  assert.equal(await lights(), 1, 'enter with the house lights on');
  await page.mouse.move(640, 480);
  await page.mouse.wheel(0, 72);
  await page.waitForFunction(start => {
    const v = document.querySelector('#cinema .cinema-shot video');
    return document.getElementById('theater').scrollTop === start + 72 &&
      v.paused && !v.seeking && v.currentTime > .05 && v.currentTime < v.duration - .05;
  }, start, { timeout: 4000 });
  const middle = await film.evaluate(v => v.currentTime);
  const duration = await film.evaluate(v => v.duration);
  const lightAt72 = await lights();
  assert.ok(Math.abs(lightAt72 - (1 - middle / duration)) < .04, 'lighting follows the curtain film');
  assert.ok(middle < duration / 3, 'a 72px scroll advances less than a third of the film');
  await page.waitForTimeout(300);
  assert.equal(await film.evaluate(v => v.currentTime), middle);
  assert.equal(await lights(), lightAt72, 'stopping the wheel holds the illumination');
  assert.deepEqual(await backdrop.evaluate(v => [v.paused, v.currentTime]), [true, 0], 'the audience waits throughout the curtain movement');
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);
  await expectProjectionAligned();
  await page.mouse.wheel(0, 155);
  await page.waitForFunction(middle => {
    const v = document.querySelector('#cinema .cinema-shot video');
    return !v.seeking && v.currentTime > middle;
  }, middle);
  await page.waitForFunction(y => document.getElementById('theater').scrollTop === y, start + 227);
  assert.ok(await page.locator('#contact').evaluate(el => el.inert), 'the curtain is still closing after 227px');
  const wheelTo = async offset => {
    const scroll = page.locator('#theater');
    const actual = await scroll.evaluate(e => e.scrollTop);
    await page.mouse.wheel(0, start + offset - actual);
    await page.waitForFunction(y => document.getElementById('theater').scrollTop === y, start + offset);
  };
  await wheelTo(320);
  assert.equal(await lights(), 0, 'the house lights are out as the curtain finishes closing');
  const copy = page.locator('.invite-finale-copy');
  assert.equal(await copy.evaluate(el => getComputedStyle(el).opacity), '0', 'the credits wait with the cast if the film loads late');
  releaseCast();
  await page.waitForFunction(() => {
    const v = document.querySelector('.finale-video');
    const opacity = Number(getComputedStyle(document.querySelector('.invite-finale-copy')).opacity);
    return !v.paused && v.currentTime > 0 && v.currentTime < .6 && opacity > 0 && opacity < 1;
  }, null, { timeout: 2500 });
  assert.equal(await backdrop.evaluate(v => v.playbackRate), 1);
  assert.equal(await backdrop.evaluate(v => Math.round(v.duration * 24)), 169, 'the film includes all five gestures after the turn');
  const started = await backdrop.evaluate(v => v.currentTime);
  await page.waitForFunction(time => document.querySelector('.finale-video').currentTime > time + .3, started);
  assert.equal(await page.locator('.finale-dolls').evaluate(el => el.inert), true);
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);

  // Even at the bottom, an extra wheel gesture changes speed without seeking past the action.
  const beforeBoost = await backdrop.evaluate(v => v.currentTime);
  await page.mouse.wheel(0, 5000);
  await page.waitForFunction(() => document.querySelector('.finale-video').playbackRate === 2);
  assert.ok(await backdrop.evaluate(v => v.currentTime) < beforeBoost + .6);
  await page.waitForFunction(() => document.querySelector('.finale-video').playbackRate === 1);
  assert.equal(await backdrop.evaluate(v => v.paused), false, 'playback continues when the mouse stops');
  assert.equal(await copy.evaluate(el => getComputedStyle(el).opacity), '1');

  // Sample all five regions of the same video frame while the group farewell runs hands-free.
  async function sampleDollsAt(time) {
    await page.waitForFunction(t => document.querySelector('.finale-video').currentTime >= t, time);
    return backdrop.evaluate(v => {
      const bounds = v.getBoundingClientRect();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 64;
      const ctx = canvas.getContext('2d');
      return [...document.querySelectorAll('.finale-dolls button')].map(button => {
        const rect = button.getBoundingClientRect();
        const sx = v.videoWidth / bounds.width, sy = v.videoHeight / bounds.height;
        ctx.drawImage(v, (rect.x - bounds.x) * sx, (rect.y - bounds.y) * sy,
          rect.width * sx, rect.height * sy, 0, 0, 64, 64);
        return canvas.toDataURL();
      });
    });
  }
  const facingFront = await sampleDollsAt(52 / 24);
  const waving = await sampleDollsAt(81 / 24);
  assert.equal(waving.length, 5);
  for (const [i, pose] of waving.entries()) assert.notEqual(pose, facingFront[i], 'doll ' + (i + 1) + ' moves');

  await expectContact(page);
  assert.deepEqual(await backdrop.evaluate(v => [v.ended, v.paused, v.loop]), [true, true, false]);
  assert.equal(await page.locator('.finale-dolls').evaluate(el => el.inert), false);
  assert.equal(await lights(), 0, 'the house lights stay down throughout the turn');
  await expectProjectionAligned();
  await page.mouse.wheel(0, 160);
  await page.waitForTimeout(200);
  assert.equal(await backdrop.evaluate(v => v.ended), true, 'the finished film does not restart on scroll');
  const reverse = page.locator('.finale-reverse-video');
  await page.mouse.wheel(0, -75);
  await page.waitForFunction(() => {
    const v = document.querySelector('.finale-reverse-video');
    return v && !v.paused && v.currentTime > .18;
  }, null, { timeout: 3000 });
  const reversing = await reverse.evaluate(v => v.currentTime);
  await page.waitForFunction(t => document.querySelector('.finale-reverse-video').currentTime > t + .5, reversing);
  assert.equal(await page.locator('#theater').evaluate(el => el.scrollTop), start + 320, 'the curtain stays closed throughout the rewind');
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);
  assert.equal(await copy.evaluate(el => getComputedStyle(el).opacity), '1');
  const turnAround = await reverse.evaluate(v => 168 / 24 - v.currentTime);
  await page.mouse.wheel(0, 55);
  await page.waitForFunction(t => {
    const v = document.querySelector('.finale-video');
    return !v.paused && !v.seeking && v.currentTime >= t - .15 && v.currentTime <= t + .4;
  }, turnAround, { timeout: 2500 });
  await page.mouse.wheel(0, -60);
  await page.waitForFunction(() => document.querySelector('.finale-reverse-video').ended, null, { timeout: 9500 });
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.finale-opening-frame')).visibility === 'visible');
  assert.equal(await page.locator('#cinema-antler-frame').getAttribute('viewBox'), '0 0 320 160');
  assert.equal(await copy.evaluate(el => getComputedStyle(el).opacity), '0', 'credits disappear with the rewound cast');
  assert.ok(await page.locator('#contact').evaluate(el => el.inert), 'the invisible interview button cannot receive focus');
  assert.equal(await shade.evaluate(el => getComputedStyle(el).opacity), '1', 'the rewound pose uses the same purple gel as the first frame');
  await wheelTo(168);
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open && document.querySelector('.finale-video').currentTime === 0);
  await wheelTo(24);
  assert.ok(await lights() > lightAt72, 'reopening the curtain brings up the lights');
  await page.waitForFunction(middle => {
    const v = document.querySelector('#cinema .cinema-shot video');
    return !v.seeking && v.currentTime < middle && v.paused;
  }, middle);
  assert.equal(await copy.evaluate(el => getComputedStyle(el).opacity), '0');
  await wheelTo(320);
  await page.waitForFunction(() => {
    const v = document.querySelector('.finale-video');
    return !v.paused && v.currentTime > .05 && v.currentTime < 1;
  });
  await page.mouse.wheel(0, -48);
  await page.waitForFunction(() => document.querySelector('.finale-reverse-video').ended);
  await wheelTo(100);
  await page.waitForFunction(() => {
    const v = document.querySelector('.finale-video');
    return v.paused && v.currentTime === 0 && document.querySelector('#contact').inert;
  });
});

test('a scroll finishes on an endpoint even when the opposite film loads late', async t => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  t.after(() => page.close());
  let releaseReverse;
  const reverseDownload = new Promise(resolve => { releaseReverse = resolve; });
  t.after(releaseReverse);
  await page.route('http://portfolio.test/**', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path.endsWith('/cinema-turn-reverse.mp4')) await reverseDownload;
    await route.fulfill({ path: fileURLToPath(new URL('.' + path, portfolio)) });
  });
  await page.goto('http://portfolio.test/index.html#cinema');
  await page.mouse.move(640, 480);
  const { end, top } = await cinemaStops(page);
  await page.mouse.wheel(0, end - top);
  const forward = page.locator('.finale-video');
  await page.waitForFunction(() => document.querySelector('.finale-video').currentTime > .3);
  await page.mouse.wheel(0, -60);
  const requestedAt = await forward.evaluate(video => video.currentTime);
  await page.waitForFunction(t => document.querySelector('.finale-video').currentTime > t + .3, requestedAt, { timeout: 1800 });
  // The most recent direction wins, even if the wheel stops before the download finishes.
  await page.mouse.wheel(0, 60);
  await page.mouse.wheel(0, -60);
  releaseReverse();
  await page.waitForFunction(() => document.querySelector('.finale-reverse-video').ended, null, { timeout: 11000 });
  await page.waitForFunction(() => document.querySelector('#cinema-antler-frame').getAttribute('viewBox') === '0 0 320 160');
  assert.ok(await page.locator('.finale-reverse-video').evaluate(video => video.paused && !video.loop));
  assert.ok(await page.locator('.finale-dolls').evaluate(group => group.inert));
  await page.mouse.wheel(0, 60);
  await page.waitForFunction(() => document.querySelector('.finale-video').ended &&
    document.querySelector('.cinema-stage').dataset.castView === 'poster', null, { timeout: 11000 });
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

test('a backward swipe on a direct contact link rewinds from the final pose', async t => {
  const page = await openReader(t, '#contact', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await expectContact(page);
  const stage = page.locator('.cinema-stage');
  assert.equal(await stage.getAttribute('data-cast-view'), 'poster');
  const bottom = await page.locator('#theater').evaluate(el => el.scrollTop);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 62, y: 370 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 62, y: 480 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForFunction(() => {
    const clip = document.querySelector('.finale-reverse-video');
    return !clip.paused && clip.currentTime > .4 && document.querySelector('.cinema-stage').dataset.castView === 'reverse';
  }, null, { timeout: 3000 });
  assert.equal(await page.locator('#theater').evaluate(el => el.scrollTop), bottom);
  assert.equal(await page.locator('.finale-video').evaluate(v => v.paused), true);
  assert.equal(await page.locator('#finale-contact-card').isVisible(), false);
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
  // The right end of the button overlaps the deer's hit area at this viewport.
  const button = await trigger.boundingBox();
  await page.touchscreen.tap(button.x + button.width - 8, button.y + button.height / 2);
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

for (const viewport of [{ width: 1105, height: 850 }, { width: 1893, height: 827 }, { width: 390, height: 844 }]) {
  test('the opening pulls back from the fullscreen slide into the lit theater at ' + viewport.width, async t => {
    const page = await openReader(t, '#cinema', { viewport });
    const { top, wide } = await cinemaStops(page);
    assert.ok(wide > top, 'the open curtain has its own scroll segment');
    const pic = page.locator('.finale-picture');
    const aperture = page.locator('.cinema-aperture');
    const title = page.locator('.cinema-slide-title');
    const initial = await aperture.boundingBox();
    assert.ok(initial.x <= .1 && initial.y <= .1 && initial.x + initial.width >= viewport.width - .1 &&
      initial.y + initial.height >= viewport.height - .1, 'the first projection covers all four viewport edges');
    const lettering = await title.boundingBox();
    assert.ok(lettering.x >= 0 && lettering.x + lettering.width <= viewport.width + 1 &&
      lettering.y >= 0 && lettering.y + lettering.height <= viewport.height, 'the entire title is visible');
    const doorway = await page.locator('.cinema-slide-room').boundingBox();
    assert.ok(doorway.x + .69 * doorway.width >= 0 && doorway.x + .85 * doorway.width <= viewport.width &&
      doorway.y + .04 * doorway.height >= 0 && doorway.y + .94 * doorway.height <= viewport.height,
    'the figure fits from the top of the hair to the feet');
    const openingState = () => page.evaluate(() => [
      +document.querySelector('.cinema-stage').style.getPropertyValue('--house-light'),
      ...[...document.querySelectorAll('.cinema-shot video, .finale-video')].map(v => [v.paused, v.currentTime])
    ]);
    await scrollReaderTo(page, Math.round((top + wide) / 2));
    const middle = await aperture.boundingBox();
    assert.ok(middle.width < initial.width);
    assert.deepEqual(await openingState(), [1, [true, 0], [true, 0]]);
    await scrollReaderTo(page, wide);
    const screen = await aperture.boundingBox();
    assert.ok(screen.width < middle.width && screen.y >= 0 && screen.y + screen.height < viewport.height);
    assert.deepEqual(await openingState(), [1, [true, 0], [true, 0]]);
    const original = await pic.boundingBox();
    assert.ok(Math.abs(original.width - original.height) < .1, 'the native film scales uniformly');
    // The reference shows the original stage from about y=124 to 1230 in its 1440px frame.
    if (viewport.width === 1105) {
      assert.ok(Math.abs(original.width - viewport.width) < 2);
      assert.ok(Math.abs(original.y / original.height * 1440 + 124) < 5);
    }
    for (const point of [[45, 766], [1395, 766]]) {
      const x = original.x + point[0] / 1440 * original.width;
      const y = original.y + point[1] / 1440 * original.height;
      assert.ok(x >= 0 && x < viewport.width && y >= 0 && y < viewport.height, 'both original staircases fit');
    }
    for (const layer of await page.locator('.finale-video, .finale-reverse-video, .finale-opening-frame, .finale-ready-frame').all()) {
      assert.deepEqual(await layer.boundingBox(), original);
    }
    await scrollReaderTo(page, Math.round((top + wide) / 2));
    assert.deepEqual(await aperture.boundingBox(), middle);
    await scrollReaderTo(page, top);
    assert.deepEqual(await aperture.boundingBox(), initial);
    assert.deepEqual(await openingState(), [1, [true, 0], [true, 0]]);
  });
}

test('resizing during the pullback preserves the same point in the camera move', async t => {
  const page = await openReader(t, '#cinema', { viewport: { width: 1105, height: 850 }, hasTouch: true });
  const before = await cinemaStops(page);
  await scrollReaderTo(page, Math.round(before.top + .43 * (before.wide - before.top)));
  await page.setViewportSize({ width: 390, height: 844 });
  const after = await cinemaStops(page);
  const target = Math.round(after.top + .43 * (after.wide - after.top));
  await page.waitForFunction(y => Math.abs(document.querySelector('#theater').scrollTop - y) <= 1, target,
    { timeout: 1800 });
  assert.equal(await page.locator('.cinema-stage').evaluate(el => el.style.getPropertyValue('--house-light')), '1');
});

for (const viewport of [{ width: 1440, height: 780 }, { width: 1920, height: 1032 },
  { width: 1920, height: 1000 }, { width: 1920, height: 1080 }]) {
  test('the cinema uses the full film width and Figma crop at ' + viewport.width + ' × ' + viewport.height, async t => {
    const page = await openReader(t, '#cinema', { viewport });
    const { top, wide, end } = await cinemaStops(page);
    const picture = page.locator('.finale-picture');
    const scale = viewport.width / 1440;
    await scrollReaderTo(page, top - 440);
    await page.waitForFunction(() => !document.body.hasAttribute('data-cinema-view'));
    await scrollReaderTo(page, wide);
    const open = await picture.boundingBox();
    assert.equal(open.x, 0);
    assert.equal(open.width, viewport.width);
    assert.equal(open.height, open.width);
    assert.ok(Math.abs(open.y + 210 * scale) < 1, 'the entire projection is in the opening shot');
    assert.equal(await page.locator('.cinema-sidewalls').isVisible(), false);
    await scrollReaderTo(page, Math.round((wide + end) / 2));
    const halfway = await picture.boundingBox();
    await scrollReaderTo(page, end);
    const closed = await picture.boundingBox();
    assert.equal(halfway.width, open.width);
    assert.equal(closed.width, open.width);
    assert.ok(Math.abs(halfway.y - (open.y + closed.y) / 2) < 2, 'the same scene pans with the curtain');
    assert.ok(Math.abs(closed.y + 1156 * scale - viewport.height) < 1, 'both feet and the original floor fit');
    for (const selector of ['.finale-opening-frame', '.finale-video', '.finale-reverse-video', '.finale-ready-frame']) {
      assert.deepEqual(await page.locator(selector).boundingBox(), closed, selector);
    }
    if (viewport.height === 780 || viewport.height === 1032) {
      const title = await page.locator('#contact-title').boundingBox();
      const referenceY = viewport.height === 780 ? 110 : 137;
      assert.ok(Math.abs(title.y - referenceY) < 2, 'credits match the visible Figma frame');
    }
  });
}

test('the opening name and title use the closing title face, including all Chinese glyphs', async t => {
  const page = await openReader(t, '#cinema', { viewport: { width: 1495, height: 820 } });
  const title = page.locator('.cinema-slide-title');
  assert.equal((await title.textContent()).replace(/\s/g, ''), '黄清文2026作品复盘');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  await page.evaluate(() => document.fonts.ready);
  for (const selector of ['.cinema-slide-title > :first-child', '.cinema-slide-title > :last-child', '#contact-title']) {
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    assert.ok(fonts.length && fonts.every(f => f.isCustomFont && /FangYuan/i.test(f.postScriptName)), selector);
  }
});

test('the projection passes behind both antlers and remains visible in the gap', async t => {
  const page = await openReader(t, '#contact', { viewport: { width: 1440, height: 932 } });
  await page.waitForFunction(() => document.querySelector('.cinema-stage').hasAttribute('data-turned'));
  await page.locator('.finale-ready-frame').evaluate(img => img.decode());
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open);
  const stage = await page.locator('.finale-composition').boundingBox();
  const sample = (x, y) => page.screenshot({ clip: {
    x: Math.round(stage.x + stage.width * x / 1440),
    y: Math.round(stage.y + stage.height * y / 932), width: 3, height: 3
  } });
  const points = [[907, 365], [1008, 365], [959, 365]];
  const samples = () => Promise.all(points.map(([x, y]) => sample(x, y)));
  const resting = await samples();
  // Exercise the overlap possible while seeking back through the transition.
  await page.addStyleTag({ content: '.cinema-shot { opacity: 1 !important; background: lime; } .cinema-shot video { visibility: hidden; }' });
  const projected = await samples();
  assert.deepEqual(projected[0], resting[0], 'left antler in front');
  assert.deepEqual(projected[1], resting[1], 'right antler in front');
  assert.notDeepEqual(projected[2], resting[2], 'screen still visible between the antlers');
});

test('after the turn, hovering each doll plays only its own closing gesture', async t => {
  const page = await openReader(t, '#contact', { viewport: { width: 1440, height: 900 } });
  const actors = page.locator('.finale-dolls button');
  assert.equal(await actors.count(), 5, 'five individual targets');
  await page.waitForFunction(() => !document.querySelector('.finale-dolls').inert);
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open);
  for (const actor of await actors.all()) {
    await actor.hover();
    const clip = actor.locator('video');
    await page.waitForFunction(v => !v.paused && v.currentTime > .06, await clip.elementHandle());
    assert.equal(await actors.locator('video').evaluateAll(videos => videos.filter(v => !v.paused).length), 1);
    assert.equal(await page.locator('.finale-video').evaluate(v => v.paused), true);
  }
  await page.mouse.move(4, 4);
  await page.waitForFunction(() => [...document.querySelectorAll('.finale-dolls video')].every(v => v.paused));
  await actors.first().hover();
  await page.waitForFunction(v => v.currentTime > .05 && !v.paused, await actors.first().locator('video').elementHandle());
  await page.evaluate(() => { location.hash = 'cinema'; });
  await page.waitForFunction(() => document.querySelector('.finale-video').currentTime === 0);
  assert.ok(await page.locator('.finale-dolls').evaluate(e => e.inert));
});

test('the five gesture targets follow the silhouettes and leave the gaps clickable', async t => {
  const page = await openReader(t, '#contact', { viewport: { width: 1440, height: 1440 } });
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open);
  const hits = await page.evaluate(() => {
    const dolls = [...document.querySelectorAll('.finale-dolls button')];
    const stage = document.querySelector('.finale-composition').getBoundingClientRect();
    const hit = ([x, y]) => dolls.indexOf(document.elementFromPoint(stage.x + x, stage.y + y)?.closest('button'));
    return {
      heads: [[230, 650], [469, 710], [702, 662], [960, 480], [1188, 690]].map(hit),
      gaps: [[70, 575], [387, 649], [622, 525], [852, 565], [1380, 595]].map(hit),
    };
  });
  assert.deepEqual(hits.heads, [0, 1, 2, 3, 4]);
  assert.deepEqual(hits.gaps, [-1, -1, -1, -1, -1]);
});

test('hovering the deer’s face plays the wave without repainting the jawline', async t => {
  const page = await openReader(t, '#contact', { viewport: { width: 1440, height: 1440 } });
  await page.locator('.finale-ready-frame').evaluate(img => img.decode());
  await page.waitForFunction(() => document.querySelector('.cinema-stage').dataset.castView === 'poster'
    && !document.querySelector('#finale-contact-card').open);
  const frame = await page.locator('.finale-picture').boundingBox();
  const jaw = { x: Math.round(frame.x + 887), y: Math.round(frame.y + 707), width: 156, height: 80 };
  const atRest = await page.screenshot({ clip: jaw });

  await page.mouse.move(frame.x + 964, frame.y + 699);
  const wave = page.getByRole('button', { name: '小鹿抬手' }).locator('video');
  await page.waitForFunction(v => {
    if (v.paused || v.currentTime < .51) return false;
    v.pause();
    return true;
  }, await wave.elementHandle());
  assert.ok(atRest.equals(await page.screenshot({ clip: jaw })), 'the lifted foreleg changed the jawline');
});

test('hover gestures keep the light on the stationary part of each doll', async t => {
  const page = await openReader(t, '#contact', { viewport: { width: 1440, height: 1440 } });
  await page.locator('.finale-ready-frame').evaluate(img => img.decode());
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open);
  const dolls = page.locator('.finale-dolls button');
  const patches = [[238, 815], [446, 870], [756, 767], [950, 565], [1154, 649]];
  const stage = await page.locator('.finale-composition').boundingBox();
  async function luminance([x, y]) {
    const png = await page.screenshot({ clip: { x: stage.x + x - 4, y: stage.y + y - 4, width: 9, height: 9 } });
    return page.evaluate(async src => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, 9, 9);
      let sum = 0;
      for (let i = 0; i < data.length; i += 4) {
        sum += .2126 * data[i] + .7152 * data[i + 1] + .0722 * data[i + 2];
      }
      return sum / 81;
    }, 'data:image/png;base64,' + png.toString('base64'));
  }
  for (const [i, patch] of patches.entries()) {
    const rest = await luminance(patch);
    await dolls.nth(i).hover();
    const video = dolls.nth(i).locator('video');
    await page.waitForFunction(v => !v.paused && v.currentTime >= .2, await video.elementHandle());
    const active = await luminance(patch);
    assert.ok(Math.abs(active - rest) < 6, `doll ${i + 1} went from ${rest.toFixed(1)} to ${active.toFixed(1)}`);
    await page.mouse.move(2, 82);
  }
  // As the raised foreleg uncovers the floor, the old resting limb must disappear completely.
  const arm = [840, 730];
  const lowered = await luminance(arm);
  const deer = dolls.nth(3);
  await deer.hover();
  await page.waitForFunction(v => {
    if (v.paused || v.currentTime < .51) return false;
    v.pause();
    return true;
  }, await deer.locator('video').elementHandle());
  const floor = await luminance(arm);
  assert.ok(lowered - floor > 65, `raised foreleg left a second silhouette (${lowered.toFixed(1)} → ${floor.toFixed(1)})`);
});

test('a touch or keyboard activation can replay a single doll', async t => {
  const page = await openReader(t, '#contact', { viewport: { width: 390, height: 844 }, hasTouch: true });
  const actors = page.locator('.finale-dolls button');
  assert.equal(await actors.count(), 5);
  await page.waitForFunction(() => !document.querySelector('.finale-dolls').inert);
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open);
  await actors.last().tap();
  await page.waitForFunction(v => v.currentTime > .06 && !v.paused, await actors.last().locator('video').elementHandle());
  await actors.first().focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(v => v.currentTime > .06 && !v.paused, await actors.first().locator('video').elementHandle());
  assert.equal(await actors.last().locator('video').evaluate(v => v.paused), true);
});

test('reduced motion shows the credits poster and QR without downloading either film', async t => {
  const page = await openReader(t, '#cinema', { reducedMotion: 'reduce' });
  await expectContact(page);
  assert.ok(await page.locator('#cinema video').evaluateAll(nodes => nodes.every(v => !v.currentSrc)));
  assert.equal(await page.locator('.finale-video[poster], .cinema-shot video[poster]').count(), 2);
});

test('each published project cover uses its own artwork in the shelf and directory', async t => {
  const page = await openReader(t, '#projects');
  const covers = await page.evaluate(() => window.playroomCaseGroups.flatMap(group => group.works.map(work => work.cover)));
  const hashes = await Promise.all(covers.map(async path =>
    createHash('sha256').update(await readFile(new URL(path, portfolio))).digest('hex')));
  assert.equal(new Set(hashes).size, covers.length, 'a page overlay must never be captured as multiple project covers');
});
