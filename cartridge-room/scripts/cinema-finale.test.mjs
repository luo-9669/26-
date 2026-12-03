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
  assert.ok(middle > start && middle < start + 160, 'the curtain is moving at 300 ms');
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

test('the pinned AIGC curtain advances gradually with the mouse wheel in either direction', async t => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  t.after(() => page.close());
  // Match ordinary static hosts, including the local preview which ignores Range requests.
  await page.route('http://portfolio.test/**', async route => {
    const path = new URL(route.request().url()).pathname;
    await route.fulfill({ path: fileURLToPath(new URL('.' + path, portfolio)) });
  });
  await page.goto('http://portfolio.test/index.html#cinema');
  const film = page.locator('#cinema .cinema-shot video');
  assert.equal(await page.locator('#cinema #contact').count(), 1, 'credits share the theater stage');
  const backdrop = page.locator('#cinema .finale-video');
  const composition = await page.locator('.finale-composition').boundingBox();
  const initial = await film.boundingBox();
  assert.equal(await film.getAttribute('data-src'), 'assets/story/cinema-projection.mp4');
  assert.ok(Math.abs(initial.width / composition.width - 1036 / 1440) < .002);
  assert.ok(Math.abs((initial.y - composition.y) / composition.height - 45 / 932) < .002);
  await page.waitForTimeout(250);
  assert.deepEqual(await backdrop.evaluate(v => [v.paused, v.currentTime]), [true, 0], 'enter on the first frame');
  const openingLight = page.locator('.finale-opening-light');
  const lights = () => openingLight.evaluate(el => Number(getComputedStyle(el).opacity));
  assert.deepEqual(await openingLight.evaluate(el => {
    const paint = getComputedStyle(el, '::after');
    return [paint.backgroundColor, paint.mixBlendMode];
  }), ['rgb(63, 30, 124)', 'soft-light']);
  assert.equal(await lights(), 1, 'enter with the house lights on');
  const start = await page.locator('#theater').evaluate(el => el.scrollTop);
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
  assert.ok(Math.abs((await film.boundingBox()).y - initial.y) < 2);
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
  assert.deepEqual(await backdrop.evaluate(v => [v.paused, v.currentTime]), [true, 0]);
  assert.equal(await backdrop.evaluate(v => Math.round(v.duration * 24)), 169, 'the film includes all five gestures after the turn');
  const fullTravel = await page.locator('#cinema').evaluate(e => e.offsetHeight - e.firstElementChild.offsetHeight);
  const facingFront = Math.round((320 + fullTravel) / 2);
  const halfway = Math.round((320 + facingFront) / 2);
  await page.mouse.wheel(0, halfway - 320);
  await page.waitForFunction(y => document.getElementById('theater').scrollTop === y, start + halfway, { timeout: 400 });
  await page.waitForFunction(() => {
    const v = document.querySelector('.finale-video');
    return v.paused && !v.seeking && v.currentTime > .8 && v.currentTime < 1.4;
  });
  const held = await backdrop.evaluate(v => v.currentTime);
  await page.waitForTimeout(200);
  assert.equal(await backdrop.evaluate(v => v.currentTime), held);
  const waitForFrame = frame => page.waitForFunction(n => {
    const v = document.querySelector('.finale-video');
    return v.paused && !v.seeking && Math.round(v.currentTime * 24) === n;
  }, frame);
  const actors = page.locator('.finale-dolls button');
  await page.mouse.move(8, 180);
  await wheelTo(facingFront);
  await waitForFrame(52);
  const restingPoses = await Promise.all((await actors.all()).map(actor => actor.screenshot()));
  await wheelTo(Math.round(facingFront + (fullTravel - facingFront) / 4));
  await waitForFrame(81);
  assert.equal(await page.locator('.finale-dolls').evaluate(el => el.inert), true);
  for (const [index, actor] of (await actors.all()).entries()) {
    assert.notDeepEqual(await actor.screenshot(), restingPoses[index], await actor.getAttribute('aria-label'));
  }
  await page.waitForTimeout(200);
  assert.equal(await backdrop.evaluate(v => Math.round(v.currentTime * 24)), 81, 'a pause holds the group gesture');
  await wheelTo(facingFront);
  await waitForFrame(52);
  assert.deepEqual(await actors.last().screenshot(), restingPoses[4], 'rewinding restores the lowered wand');
  await wheelTo(fullTravel);
  await waitForFrame(168);
  await expectContact(page);
  assert.equal(await lights(), 0, 'the house lights stay down throughout the turn');
  assert.ok(Math.abs((await film.boundingBox()).y - initial.y) < 2);
  await wheelTo(168);
  await page.waitForFunction(() => !document.querySelector('#finale-contact-card').open && document.querySelector('.finale-video').currentTime === 0);
  await wheelTo(24);
  assert.ok(await lights() > lightAt72, 'reopening the curtain brings up the lights');
  await page.waitForFunction(middle => {
    const v = document.querySelector('#cinema .cinema-shot video');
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

test('the theater fills an ultrawide browser and keeps all five dolls inside the picture', async t => {
  const viewport = { width: 1893, height: 827 };
  const page = await openReader(t, '#cinema', { viewport });
  const scene = await page.locator('#contact').boundingBox();
  assert.deepEqual(scene, { x: 0, y: 0, ...viewport });
  const picture = await page.locator('.finale-video').boundingBox();
  assert.ok(picture.x <= 0 && picture.x + picture.width >= viewport.width - 1, 'the projected scene reaches both edges');
  const actors = page.locator('.finale-dolls button');
  assert.equal(await actors.count(), 5);
  for (const actor of await actors.all()) {
    const box = await actor.boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= viewport.width + 1 && box.y + box.height <= viewport.height + 1);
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
  const films = await page.locator('#cinema video').evaluateAll(nodes => nodes.map(v => [v.currentSrc, !!v.poster]));
  assert.ok(films.every(([src]) => src === ''));
  assert.ok(films[0][1] && films[1][1]);
});

test('each published project cover uses its own artwork in the shelf and directory', async t => {
  const page = await openReader(t, '#projects');
  const covers = await page.evaluate(() => window.playroomCaseGroups.flatMap(group => group.works.map(work => work.cover)));
  const hashes = await Promise.all(covers.map(async path =>
    createHash('sha256').update(await readFile(new URL(path, portfolio))).digest('hex')));
  assert.equal(new Set(hashes).size, covers.length, 'a page overlay must never be captured as multiple project covers');
});
