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

function sameBounds(a, b) {
  a.forEach((n, i) => assert.ok(Math.abs(n - b[i]) < 1, `bounds differ: ${a} and ${b}`));
}

test('the last project leaves fifteen scrollable pixels before the AIGC opening', async t => {
  const page = await open(t, {}, '#recap-end');
  const boundary = await page.evaluate(() => {
    const projectEnd = document.getElementById('recapChapter').getBoundingClientRect().bottom;
    return {
      gap: document.getElementById('ai').getBoundingClientRect().top - projectEnd,
      alignment: projectEnd - document.getElementById('theater').getBoundingClientRect().bottom,
    };
  });
  assert.equal(boundary.gap, 15);
  assert.ok(Math.abs(boundary.alignment) < 1);
  const theater = page.locator('#theater');
  await theater.evaluate(async el => {
    const scrolled = new Promise(resolve => el.addEventListener('scroll', resolve, { once: true }));
    el.scrollBy(0, 14);
    await scrolled;
  });
  assert.equal(await page.locator('.ai-shutter').count(), 0);
  assert.equal(new URL(page.url()).hash, '#recap-end');
  await theater.evaluate(el => el.scrollBy(0, 12));
  await page.waitForURL(url => url.hash === '#ai');
  assert.ok(await theater.evaluate(el =>
    Math.abs(document.getElementById('ai').getBoundingClientRect().top - el.getBoundingClientRect().top) < 1));
});

test('AIGC dots follow the gallery, workflow and finale in both scroll directions', async t => {
  for (const options of [
    { viewport: { width: 1440, height: 900 } },
    { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' },
  ]) {
    const page = await open(t, options);
    const nav = page.getByRole('navigation', { name: 'AIGC 板块导航' });
    const active = nav.locator('[aria-current="location"]');
    async function checkCurrent(hash) {
      await nav.locator(`[href="${hash}"][aria-current="location"]`).waitFor();
      assert.equal(await active.count(), 1);
    }
    assert.equal(await nav.getByRole('link').count(), 3);
    await checkCurrent('#ai');
    await page.locator('#ai-prototype').evaluate(el => el.scrollIntoView());
    await checkCurrent('#ai-prototype');
    await page.locator('#cinema').evaluate(el => el.scrollIntoView());
    await checkCurrent('#cinema');
    await page.locator('#ai-prototype').evaluate(el => el.scrollIntoView());
    await checkCurrent('#ai-prototype');
    await page.locator('#ai').evaluate(el => el.scrollIntoView());
    await checkCurrent('#ai');
    for (const hash of ['#ai-prototype', '#ai']) {
      await nav.locator(`[href="${hash}"]`).click();
      await checkCurrent(hash);
      assert.equal(new URL(page.url()).hash, hash);
    }
    if (!await page.locator('#nav-resume').isVisible()) await page.locator('#mobile-nav-toggle').click();
    await page.locator('#nav-resume').click();
    await checkCurrent('#cinema');
    assert.ok(await nav.locator('a').evaluateAll(links => links.every(link =>
      getComputedStyle(link, '::before').boxShadow === 'none')));
    await nav.locator('[href="#ai"]').click();
    await checkCurrent('#ai');
    await nav.locator('[href="#cinema"]').click();
    await checkCurrent('#cinema');
    if (!await page.locator('#nav-about').isVisible()) await page.locator('#mobile-nav-toggle').click();
    await page.locator('#nav-about').click();
    await nav.waitFor({ state: 'hidden' });
  }
});

test('scroll and navigation animate between the recap, gallery and workflow', async t => {
  const page = await open(t, { viewport: { width: 1280, height: 800 } }, '#recap-end');
  const screen = page.locator('#theater');
  const positions = await screen.evaluate(el => {
    const topOf = selector => el.scrollTop + document.querySelector(selector).getBoundingClientRect().top - el.getBoundingClientRect().top;
    const recap = el.scrollTop + document.querySelector('#recapChapter').getBoundingClientRect().bottom - el.getBoundingClientRect().bottom;
    return { recap, gallery: topOf('#ai'), workflow: topOf('#ai-prototype') };
  });
  async function expectTransition(action, destination) {
    const from = await screen.evaluate(el => {
      window.readerPositions = [];
      el.onscroll = () => window.readerPositions.push(el.scrollTop);
      return el.scrollTop;
    });
    await action();
    await page.waitForFunction(y => Math.abs(document.querySelector('#theater').scrollTop - y) < 1, destination);
    const frames = await page.evaluate(() => window.readerPositions);
    const middle = frames.filter(y => Math.min(from, destination) + 2 < y && y < Math.max(from, destination) - 2);
    assert.ok(new Set(middle).size >= 3, 'page movement includes intermediate positions');
  }
  await page.mouse.move(640, 280);
  await expectTransition(() => page.mouse.wheel(0, 70), positions.gallery);
  await expectTransition(() => page.mouse.wheel(0, -70), positions.recap);
  await expectTransition(() => page.locator('#nav-ai').click(), positions.gallery);
  await expectTransition(() => page.locator('.ai-section-nav [href=\"#ai-prototype\"]').click(), positions.workflow);
  await expectTransition(() => page.locator('.ai-section-nav [href=\"#ai\"]').click(), positions.gallery);
  const list = page.locator('.ai-showcase-cards');
  await list.hover();
  await page.mouse.wheel(0, 1600);
  await page.waitForFunction(() => {
    const el = document.querySelector('.ai-showcase-cards');
    return el.scrollWidth - el.clientWidth - el.scrollLeft < 1;
  });
  await page.waitForTimeout(260);
  await expectTransition(() => page.mouse.wheel(0, 70), positions.workflow);
});

test('each AIGC card opens its own artwork and returns focus to the card', async t => {
  const page = await open(t, { viewport: { width: 1440, height: 900 } });
  const list = page.locator('.ai-showcase-cards');
  const preview = page.locator('#ai-preview');
  const tiles = list.getByRole('button');
  const expected = await page.locator('.ai-showcase-card').evaluateAll(prints => prints.map(print => {
    const work = print.dataset.copyOf ? document.getElementById(print.dataset.copyOf) : print;
    return {
      title: print.getAttribute('aria-label'),
      details: Array.from(work.querySelector('template').content.querySelectorAll('img'), img => img.getAttribute('src')),
    };
  }));
  assert.deepEqual(expected[5], { title: '贝贝龙 - IP', details: ['assets/aigc/beibeilong-full.webp'] });
  assert.equal(await tiles.count(), expected.length);
  const scrollTop = () => page.locator('#theater').evaluate(el => el.scrollTop);
  const position = await scrollTop();
  for (const [index, tile] of (await tiles.all()).entries()) {
    const { title, details } = expected[index];
    assert.equal(await tile.getAttribute('aria-label'), title);
    await tile.click();
    const artwork = preview.locator('.jogg-stage img');
    if (title === '蝉镜交互数字人') {
      const reader = preview.locator('.image-long-read');
      assert.deepEqual(await reader.locator('img').evaluateAll(images => images.map(img => img.getAttribute('src'))), details);
      await reader.locator('img').last().scrollIntoViewIfNeeded();
      assert.ok(await reader.evaluate(el => el.scrollTop > el.clientHeight));
    } else {
      assert.ok((await artwork.getAttribute('src')).endsWith(details[0]));
    }
    await preview.locator('.jogg-close').click();
    await page.waitForFunction(label => history.state?.aiTicket == null &&
      document.activeElement.getAttribute('aria-label') === label, title);
    assert.ok(Math.abs(await scrollTop() - position) < 1);
  }
  const firstImage = expected[0].details[0];
  await tiles.first().press('Enter');
  await preview.waitFor();
  assert.ok((await preview.locator('.jogg-stage img').getAttribute('src')).endsWith(firstImage));
  await page.goBack();
  await preview.waitFor({ state: 'hidden' });
  await page.goForward();
  await preview.waitFor();
  assert.ok((await preview.locator('.jogg-stage img').getAttribute('src')).endsWith(firstImage));
  await page.keyboard.press('Escape');
  await preview.waitFor({ state: 'hidden' });
});

test('tapping an AIGC card on a phone opens its artwork', async t => {
  const page = await open(t, { viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce' }, '#ai-gallery');
  const tile = page.locator('.ai-showcase-cards').getByRole('button', { name: '麦麦鹿 - IP', exact: true });
  await tile.tap();
  assert.ok((await page.locator('#ai-preview:modal .jogg-stage img').getAttribute('src')).endsWith('maimai-deer-full.webp'));
  await page.locator('#ai-preview .jogg-close').tap();
  await page.waitForFunction(el => history.state?.aiTicket == null && document.activeElement === el,
    await tile.elementHandle());
});

test('opening a print shows the full artwork directly and preserves project switching and dismissal', async t => {
  const page = await open(t, { reducedMotion: 'no-preference' });
  const third = page.locator('.ai-showcase-cards > li').nth(2).getByRole('button', { name: '啾啾不同造型' });
  await third.press('Enter');
  const preview = page.locator('#ai-preview:modal');
  const artwork = preview.locator('.jogg-stage img');
  assert.ok((await artwork.getAttribute('src')).endsWith('jiujiu-outfits-full.webp'));
  await preview.getByRole('button', {name: '下一页'}).click();
  assert.ok((await artwork.getAttribute('src')).endsWith('maimai-deer-full.webp'));
  await preview.locator('.jogg-close').click();
  await page.waitForFunction(() => history.state?.aiTicket == null);
  await page.goForward();
  await preview.waitFor();
  assert.ok((await artwork.getAttribute('src')).endsWith('maimai-deer-full.webp'));
  await page.goBack();
  await preview.waitFor({state:'hidden'});
});

test('the header switches the AIGC artwork between night and day and remembers the day palette', async t => {
  const page = await open(t, { reducedMotion: 'reduce' });
  const toggle = page.getByRole('switch', { name: '夜间模式' });
  const night = { background: 'rgb(2, 0, 20)', title: 'rgb(255, 255, 255)' };
  const day = { background: 'rgb(255, 255, 255)', title: 'rgb(34, 34, 34)' };
  async function checkPalette(expected) {
    await page.waitForFunction(({ background, title }) => {
      const hero = document.getElementById('ai-showcase');
      return getComputedStyle(hero).backgroundColor === background
        && getComputedStyle(hero.querySelector('h1')).color === title
        && getComputedStyle(hero.querySelector('.ai-hint-arrow')).backgroundImage.includes('rgb(255, 240, 88)');
    }, expected, { timeout: 3000 });
    const cards = page.locator('.ai-showcase-cards .ai-photo-card');
    assert.ok(await cards.locator('.ai-photo-caption').evaluateAll(captions =>
      captions.every(n => getComputedStyle(n).color === 'rgb(34, 34, 34)' && getComputedStyle(n).fontWeight === '600')));
  }
  await checkPalette(night);
  await toggle.click();
  await checkPalette(day);
  await page.reload();
  await page.waitForSelector('#ai-showcase:visible');
  await checkPalette(day);
  await toggle.click();
  await checkPalette(night);
});

test('the final AIGC page shows the end tip and stays on the same image', async t => {
  const page = await open(t, { reducedMotion: 'reduce' }, '#ai-wall');
  await page.locator('.ai-showcase-card').last().click();
  const viewer = page.locator('#ai-preview:modal');
  const image = viewer.locator('.jogg-stage img');
  const last = await image.getAttribute('src');
  assert.ok(last.endsWith('beibeilong-full.webp'));
  await viewer.getByRole('button', {name: '下一页'}).click();
  assert.equal(await image.getAttribute('src'), last);
  assert.equal(await viewer.getByRole('status').filter({hasText:'已是最后一页'}).innerText(), '已是最后一页');
  await viewer.getByRole('button', {name: '上一页'}).click();
  assert.ok((await viewer.locator('.image-long-read img').last().getAttribute('src')).endsWith('chanjing-interactive-contact.webp'));
});

test('chat resources open the contact dialog and the Black Friday preview stays interactive', async t => {
  const page = await open(t, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' },
    '?chat=avatar-review#ai-prototype');
  const transcripts = page.locator('.wf-paper');
  assert.deepEqual(await transcripts.locator('a[href], [download]').allTextContents(), [],
    'the transcripts must not expose navigable destinations or downloads');

  const dialog = page.getByRole('dialog', { name: '请联系黄清文申请权限' });
  async function checkResource(button, keyboard = false) {
    const url = page.url();
    if (keyboard) {
      await button.focus();
      await page.keyboard.press('Enter');
    } else {
      await button.click();
    }
    await dialog.waitFor();
    assert.ok(await dialog.evaluate(element => element.matches(':modal')));
    assert.ok(await dialog.getByRole('img', { name: '黄清文的微信二维码' }).isVisible());
    if (keyboard) await page.keyboard.press('Escape');
    else await dialog.getByRole('button', { name: '关闭' }).click();
    await dialog.waitFor({ state: 'hidden' });
    assert.ok(await button.evaluate(element => document.activeElement === element));
    assert.equal(page.url(), url);
    assert.equal(page.context().pages().length, 1);
  }

  await checkResource(transcripts.getByRole('button', { name: 'HeyGen 官方教程' }), true);
  await page.locator('[data-thread="product-design-skill"]').click();
  for (const name of ['原稿分析', '完整 ZIP 备份', /业务链路图写法参考/]) {
    await checkResource(transcripts.getByRole('button', { name, exact: true }));
  }

  await page.locator('[data-thread="jogg-black-friday"]').click();
  const figma = transcripts.locator('.wf-figma-link');
  assert.deepEqual(await figma.allTextContents(), ['商品页动效稿', '横幅与提示条设计稿', 'Upgrade 角标设计稿']);
  for (const design of await figma.all()) await checkResource(design);
  await checkResource(transcripts.getByRole('button', { name: '前台 !348' }));

  await page.getByRole('button', { name: '关闭本地页面' }).click();
  await page.getByRole('button', { name: '打开本地页面' }).click();
  const campaign = page.frameLocator('#wf-local-content iframe');
  await campaign.locator('#spin').click();
  await campaign.locator('#reward').waitFor();
  assert.equal(await dialog.isVisible(), false);
});

test('Codex waits for the reader to enter view, then reveals the selected reply in parts', async t => {
  const page = await open(t, { reducedMotion: 'no-preference' }, '#ai-gallery');
  const paper = page.locator('.wf-paper');
  const answer = paper.locator('#wf-avatar-review [data-reading-start] + .wf-answer');
  await page.waitForTimeout(1100); // Stay in the gallery past the thinking interval.
  await paper.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const thinking = answer.getByRole('status');
  assert.ok(await thinking.isVisible(), 'the thinking indicator is visible on arrival');
  assert.match(await thinking.textContent(), /正在思考/);
  const first = answer.locator('p').first();
  assert.equal(await first.isVisible(), false);
  await first.waitFor();
  assert.equal(await thinking.isVisible(), false);
  assert.equal(await answer.locator('table').isVisible(), false, 'the table follows the opening paragraph');
  await answer.locator('p').last().waitFor();
  assert.ok(await answer.locator('table').isVisible());
});

test('switching a Codex chat restarts the reply, and stopping or reducing motion reveals it immediately', async t => {
  const page = await open(t, { reducedMotion: 'no-preference' }, '?chat=chanjing-seven-step#ai-prototype');
  const panel = page.locator('#wf-chanjing-seven-step');
  assert.ok(await panel.getByRole('status').isVisible(), 'a direct link replays its selected chat');
  await page.locator('[data-thread="jogg-development"]').click();
  const next = page.locator('#wf-jogg-development');
  assert.ok(await next.getByRole('status').isVisible());
  await page.getByRole('button', { name: '停止回放' }).click();
  assert.equal(await next.getByRole('status').isVisible(), false);
  assert.ok(await next.locator('.wf-answer').last().isVisible());
  await page.goBack();
  await panel.getByRole('status').waitFor();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await panel.getByRole('status').waitFor({ state: 'hidden' });
  assert.ok(await panel.locator('.wf-answer table').isVisible());
  await page.locator('[data-thread="jogg-development"]').click();
  assert.equal(await next.getByRole('status').isVisible(), false);
  assert.ok(await next.locator('.wf-answer').first().locator('p').first().isVisible());
});

test('the workflow follows both transcripts, clicks the second chat and stops at its last reply', async t => {
  const page = await open(t, { viewport: { width: 1468, height: 790 } }, '#ai-gallery');
  await page.clock.install();
  const paper = page.locator('.wf-paper');
  const first = page.locator('#wf-avatar-review');
  const second = page.locator('#wf-jogg-development');
  const secondButton = page.locator('[data-thread="jogg-development"]');
  const selected = page.locator('.wf-nav [aria-pressed="true"]');
  const lastPart = panel => panel.locator('.wf-answer').last().locator('p, li').last();
  async function playUntil(visible, limit = 60000) {
    for (let elapsed = 0; elapsed < limit; elapsed += 300) {
      if (await visible.isVisible()) return;
      await page.clock.runFor(300);
    }
    assert.fail('Timed out waiting for ' + visible);
  }

  await paper.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await first.getByRole('status').waitFor();
  const start = await paper.evaluate(el => el.scrollTop);
  const outer = await page.locator('#theater').evaluate(el => el.scrollTop);
  const historyLength = await page.evaluate(() => history.length);
  await playUntil(first.getByText('我会给他上一节的讲师图', { exact: false }));
  assert.equal(await lastPart(first).isVisible(), false, 'later turns are still queued');
  await page.waitForFunction(y => document.querySelector('.wf-paper').scrollTop > y + 100, start);
  await playUntil(lastPart(first));
  assert.equal(await selected.getAttribute('data-thread'), 'avatar-review');
  await playUntil(page.locator('.wf-desktop .wf-demo-cursor:visible'));
  assert.equal(await secondButton.getAttribute('aria-pressed'), 'false', 'the cursor arrives before selecting');
  await playUntil(second.getByRole('status'));
  assert.equal(await selected.getAttribute('data-thread'), 'jogg-development');
  assert.equal(await lastPart(second).isVisible(), false);
  assert.ok(await paper.evaluate(el => el.scrollTop) < 5, 'the second chat starts at the top');
  await playUntil(lastPart(second));
  await playUntil(page.locator('#wf-submit:disabled'));
  await page.waitForFunction(() => {
    const el = document.querySelector('.wf-paper');
    return el.scrollHeight - el.scrollTop - el.clientHeight < 3;
  });
  await page.clock.runFor(3000);
  assert.equal(await selected.getAttribute('data-thread'), 'jogg-development');
  assert.equal(await page.locator('#theater').evaluate(el => el.scrollTop), outer);
  assert.equal(await page.evaluate(() => history.length), historyLength);
});

test('workflow chats share the Black Friday window, slide left and enlarge on hover', async t => {
  const viewport = { width: 1920, height: 820 };
  const page = await open(t, { viewport, reducedMotion: 'no-preference' }, '?chat=jogg-black-friday#ai-prototype');
  const desktop = page.locator('.wf-desktop');
  const panel = page.locator('.wf-paper > .wf-panel:visible');
  const edges = locator => locator.evaluate(async element => {
    await Promise.all(element.getAnimations().map(animation => animation.finished));
    const { left, right } = element.getBoundingClientRect();
    return [left, right];
  });
  const frame = await edges(desktop);
  const width = frame[1] - frame[0];
  assert.equal(width, 806);
  assert.ok(frame[0] >= 0 && frame[1] <= viewport.width);
  for (const selector of ['.wf-window-slot', '#wf-sidebar-toggle', '#wf-draft']) {
    assert.match(await page.locator(selector).evaluate(el => getComputedStyle(el).cursor), /workflow-input-cursor\.svg/);
  }
  await page.locator('.wf-window-slot').hover({ position: { x: width - 3, y: 18 } });
  const hovered = await edges(desktop);
  assert.ok(hovered[1] < frame[1] - 1, 'hover moves the right edge inward');
  assert.ok(Math.abs(hovered[1] - hovered[0] - width * 1.02) < 1, 'hover enlarges the window by 2%');

  await page.locator('#wf-sidebar-toggle').click();
  const transcript = await edges(panel);
  sameBounds(await edges(desktop), hovered);

  for (const chat of await page.locator('.wf-nav [data-thread]:not([data-thread="jogg-black-friday"])').all()) {
    await chat.click();
    sameBounds(await edges(desktop), hovered);
    sameBounds(await edges(panel), transcript);
  }
  await page.mouse.move(0, 0);
  sameBounds(await edges(desktop), frame);
});

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`five small keychains drop onto the workflow window and stay still at ${viewport.width}px`, async t => {
    const page = await open(t, { viewport, reducedMotion: 'no-preference' }, '#ai-gallery');
    assert.equal(await page.getByText(/一起做点\s*好作品/).count(), 0);
    const rail = page.locator('#ai-prototype .wf-keychains');
    const charms = rail.locator('.wf-charm');
    assert.equal(await charms.count(), 5);
    await rail.evaluate(async el => {
      const theater = el.closest('#theater');
      theater.scrollBy({ top: el.getBoundingClientRect().bottom - theater.getBoundingClientRect().bottom, behavior: 'instant' });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    assert.equal(await charms.first().evaluate(img => img.getAnimations().length), 0);

    await rail.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForFunction(() =>
      [...document.querySelectorAll('.wf-charm')].every(img => img.getAnimations().length));
    const animations = await rail.evaluate(el =>
      el.getAnimations({ subtree: true }).map(a => [a.animationName, a.effect.getTiming().iterations]));
    assert.deepEqual(animations, Array.from({ length: 5 }, () => ['wf-keychain-drop', 1]));
    await charms.evaluateAll(imgs => Promise.all(imgs.flatMap(img => img.getAnimations().map(a => a.finished))));
    const frame = await page.locator('.wf-desktop').boundingBox();
    const landing = await rail.boundingBox();
    assert.ok(Math.abs(landing.y + landing.height - frame.y) < 1);
    let previousRight = frame.x;
    for (const charm of await charms.all()) {
      assert.ok(await charm.evaluate(img => img.complete && img.naturalWidth > 0 &&
        img.checkVisibility({ opacityProperty: true, visibilityProperty: true })));
      const box = await charm.boundingBox();
      assert.ok(box.x >= previousRight && box.x + box.width <= frame.x + frame.width);
      assert.ok(box.height <= 95 && Math.abs(box.y + box.height - frame.y) < 15);
      previousRight = box.x + box.width;
    }
    assert.ok(await rail.evaluate(el => el.getAnimations({ subtree: true }).every(a => a.playState === 'finished')));
    if (viewport.width < 1200) {
      const copy = await page.locator('.wf-copy').boundingBox();
      assert.ok(copy.y + copy.height <= landing.y + 1);
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await rail.evaluate(el => el.getAnimations({ subtree: true }).length), 0);
    assert.ok(await charms.evaluateAll(imgs => imgs.every(img =>
      img.checkVisibility({ opacityProperty: true, visibilityProperty: true }))));
  });

  test(`closing the Jogg preview restores the conversation list at ${viewport.width}px`, async t => {
    const page = await open(t, { viewport, reducedMotion: 'reduce' }, '?chat=jogg-black-friday#ai-prototype');
    const preview = page.locator('#wf-local-page');
    const previewToggle = page.locator('#wf-local-toggle');
    const sidebarToggle = page.locator('#wf-sidebar-toggle');
    const chats = page.getByRole('navigation', { name: '对话列表' });
    const currentChat = chats.getByRole('button', { name: 'Jogg 黑五活动开发', pressed: true });

    for (const close of [page.getByRole('button', { name: '关闭本地页面' }), previewToggle]) {
      await close.click();
      assert.equal(await preview.isVisible(), false);
      assert.ok(await currentChat.isVisible(), 'closing the preview shows the selected chat in the list');
      assert.equal(await sidebarToggle.getAttribute('aria-expanded'), 'true');

      await previewToggle.click();
      assert.ok(await preview.isVisible());
      assert.equal(await chats.isVisible(), false);
      assert.equal(await sidebarToggle.getAttribute('aria-expanded'), 'false');
    }
  });

  test(`the AIGC rail reveals the sixth card and releases the mouse wheel at its end at ${viewport.width}px`, async t => {
    const page = await open(t, { viewport }, '#ai-wall');
    await page.waitForURL(url => url.hash === '#ai');
    assert.equal(await page.locator('#ai-gallery').isVisible(), false);
    const list = page.locator('.ai-showcase-cards');
    const last = list.getByRole('button').nth(5);
    const initial = await last.boundingBox();
    const rail = await list.boundingBox();
    assert.ok(initial.x + initial.width > rail.x + rail.width);
    const overlaps = await list.locator('li').evaluateAll(items => items.slice(1).map((item, i) =>
      items[i].getBoundingClientRect().right - item.getBoundingClientRect().left));
    assert.ok(overlaps[0] > 0 && overlaps.every(value => Math.abs(value - overlaps[0]) < 1));
    const theater = page.locator('#theater');
    const top = await theater.evaluate(el => el.scrollTop);
    // Start in the blank area above the cards.
    await page.mouse.move(viewport.width / 2, rail.y - 20);
    await page.mouse.wheel(0, 2500);
    await page.waitForFunction(() => {
      const el = document.querySelector('.ai-showcase-cards');
      return el.scrollWidth - el.clientWidth - el.scrollLeft < 1;
    });
    const end = await theater.evaluate(el => el.scrollTop);
    assert.ok(end > top);
    assert.ok(await theater.evaluate(el => Math.abs(el.getBoundingClientRect().top - document.querySelector('#ai-showcase').getBoundingClientRect().top) < 1));
    const box = await last.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= viewport.width);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    // A fading trackpad tail stays on the final card. Turning the wheel again
    // over the card must work even when the wheel events have no idle gap.
    for (const delta of [200, 60, 12, 3]) {
      await page.mouse.wheel(0, delta);
      assert.equal(await theater.evaluate(el => el.scrollTop), end);
    }
    await page.mouse.wheel(0, 60);
    await page.waitForFunction(() => Math.abs(document.querySelector('#ai-prototype').getBoundingClientRect().top
      - document.querySelector('#theater').getBoundingClientRect().top) < 1, null, { timeout: 2500 });
    await page.mouse.wheel(0, -2500);
    await page.waitForFunction(y => Math.abs(document.querySelector('#theater').scrollTop - y) < 1, end);
    await page.mouse.wheel(0, -2500);
    await page.waitForFunction(y => Math.abs(document.querySelector('#theater').scrollTop - y) < 1, top);
    await page.waitForTimeout(260);
    await page.mouse.wheel(0, -60);
    await page.waitForFunction(() => Math.abs(document.querySelector('#recapChapter').getBoundingClientRect().bottom
      - document.querySelector('#theater').getBoundingClientRect().bottom) < 1);
  });
}
