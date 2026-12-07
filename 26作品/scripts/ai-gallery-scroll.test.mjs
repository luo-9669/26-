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

async function scrollEntry(page, fraction) {
  await page.evaluate(async amount => {
    const theater = document.getElementById('theater');
    const first = document.getElementById('ai').getBoundingClientRect().top;
    const full = document.getElementById('ai-gallery').getBoundingClientRect().top;
    const opening = (full - first) * Math.min(amount, 1);
    const wall = theater.clientHeight * Math.max(0, amount - 1);
    theater.scrollBy({ top: first - theater.getBoundingClientRect().top + opening + wall, behavior: 'instant' });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, fraction);
}

function snapshot(page) {
  return page.evaluate(() => {
    const stage = document.querySelector('.ai-gallery-pin');
    const stack = document.getElementById('ai-showcase');
    const photo = stack.querySelector('.ai-showcase-art img');
    const wall = stage.querySelector('.ai-wall-focus img');
    const bounds = node => {
      const { x, y, width, height } = node.getBoundingClientRect();
      return [x, y, width, height];
    };
    return {
      stage: bounds(stage), room: bounds(document.getElementById('theater')),
      print: bounds(photo), wall: bounds(wall), sameImage: photo.currentSrc === wall.currentSrc,
      crop: getComputedStyle(photo).objectPosition, wallCrop: getComputedStyle(wall).objectPosition,
      opacity: Number(getComputedStyle(stack).opacity), interactive: !stack.inert,
      visible: getComputedStyle(stack).visibility === 'visible',
    };
  });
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
    assert.equal(await nav.getByRole('link').count(), 4);
    await checkCurrent('#ai');
    await scrollEntry(page, 1);
    await checkCurrent('#ai-wall');
    await page.locator('#ai-prototype').evaluate(el => el.scrollIntoView());
    await checkCurrent('#ai-prototype');
    await page.locator('#cinema').evaluate(el => el.scrollIntoView());
    await checkCurrent('#cinema');
    await page.locator('#ai-prototype').evaluate(el => el.scrollIntoView());
    await checkCurrent('#ai-prototype');
    await scrollEntry(page, 1);
    await checkCurrent('#ai-wall');
    await scrollEntry(page, 0);
    await checkCurrent('#ai');
    for (const hash of ['#ai-wall', '#ai-prototype', '#ai']) {
      await nav.locator(`[href="${hash}"]`).click();
      await checkCurrent(hash);
      assert.equal(new URL(page.url()).hash, hash);
    }
    await page.locator('#nav-resume').click();
    await checkCurrent('#cinema');
    assert.ok(await nav.locator('a').evaluateAll(links => links.every(link =>
      getComputedStyle(link, '::before').boxShadow === 'none')));
    await nav.locator('[href="#ai-wall"]').click();
    await checkCurrent('#ai-wall');
    await nav.locator('[href="#cinema"]').click();
    await checkCurrent('#cinema');
    await page.locator('#nav-about').click();
    await nav.waitFor({ state: 'hidden' });
  }
});

test('gathered gallery cards fit the artwork at desktop, square and phone sizes', async t => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 838, height: 845 }, { width: 390, height: 844 }]) {
    const page = await open(t, { viewport, reducedMotion: 'reduce' }, '#ai-gallery');
    await page.waitForFunction(() => !document.querySelector('.ai-wall-plane').inert &&
      getComputedStyle(document.querySelector('.ai-gallery-pin')).getPropertyValue('--gather').trim() === '1');
    const cards = await page.locator('.ai-wall-plane img').evaluateAll(async images => {
      await Promise.all(images.map(img => img.decode()));
      const stage = images[0].closest('.ai-gallery-pin').getBoundingClientRect();
      return images.map(img => {
        const { width, height, x, y } = img.getBoundingClientRect();
        return {
          file: img.getAttribute('src'), width, height, x, y,
          expected: width * img.naturalHeight / img.naturalWidth,
          inside: x >= stage.left - 1 && y >= stage.top - 1 &&
            x + width <= stage.right + 1 && y + height <= stage.bottom + 1,
        };
      });
    });
    const covers = await page.locator('.ai-showcase-cards .ai-showcase-art img')
      .evaluateAll(images => images.map(img => img.getAttribute('src')));
    assert.equal(covers.length, 5);
    assert.deepEqual(cards.map(card => card.file), [...covers, 'assets/aigc/beibeilong-surf-cover.webp']);
    for (const [i, { file, width, height, expected, x, y, inside }] of cards.entries()) {
      assert.ok(width > 0 && Math.abs(height - expected) < 1,
        `${file} at ${viewport.width}px is ${height}px high, expected ${expected}px`);
      assert.ok(inside, `${file} extends outside the gallery at ${viewport.width}px`);
      for (const other of cards.slice(i + 1)) {
        assert.ok(x + width <= other.x || other.x + other.width <= x ||
          y + height <= other.y || other.y + other.height <= y,
          `${file} overlaps ${other.file} at ${viewport.width}px`);
      }
    }
  }
});

test('each wall tile opens its own artwork and returns to the same point in the scroll sequence', async t => {
  const page = await open(t, { viewport: { width: 1440, height: 900 } });
  const wall = page.getByRole('group', { name: 'AIGC 作品墙' });
  const preview = page.locator('#ai-preview');
  assert.ok(await wall.evaluate(el => el.inert));
  await scrollEntry(page, 2.06);
  const tiles = wall.getByRole('button');
  const expected = await page.locator('.ai-showcase-card').evaluateAll(prints => prints.map(print => {
    const work = print.dataset.copyOf ? document.getElementById(print.dataset.copyOf) : print;
    return {
      title: print.getAttribute('aria-label'),
      details: Array.from(work.querySelector('template').content.querySelectorAll('img'), img => img.getAttribute('src')),
    };
  }));
  expected.push({ title: '贝贝龙 - IP', details: ['assets/aigc/beibeilong-full.webp'] });
  assert.equal(await tiles.count(), expected.length);
  const scrollTop = () => page.locator('#theater').evaluate(el => el.scrollTop);
  const position = await scrollTop();
  for (const [index, tile] of (await tiles.all()).entries()) {
    const { title, details } = expected[index];
    assert.equal(await tile.getAttribute('aria-label'), title);
    await tile.click();
    assert.equal(await preview.locator('h2').textContent(), title);
    const artwork = preview.locator('.ai-preview-art img');
    assert.deepEqual(await artwork.evaluateAll(images => images.map(img => img.getAttribute('src'))), details);
    if (title === '贝贝龙 - IP') {
      assert.equal(await preview.locator('.ai-preview-art a').count(), 0);
    }
    assert.ok(Math.abs((await artwork.first().boundingBox()).y) < 1, 'the full artwork starts at the top');
    await preview.locator('.ai-preview-dismiss').click();
    await page.waitForFunction(label => history.state?.aiTicket == null &&
      document.activeElement.getAttribute('aria-label') === label, title);
    assert.ok(Math.abs(await scrollTop() - position) < 1);
  }
  const firstTitle = await tiles.first().getAttribute('aria-label');
  await tiles.first().press('Enter');
  await preview.waitFor();
  assert.equal(await preview.locator('h2').textContent(), firstTitle);
  await page.goBack();
  await preview.waitFor({ state: 'hidden' });
  await page.goForward();
  await preview.waitFor();
  assert.equal(await preview.locator('h2').textContent(), firstTitle);
  await page.keyboard.press('Escape');
  await preview.waitFor({ state: 'hidden' });
});

test('touching a wall tile on a phone opens the tapped image', async t => {
  const page = await open(t, { viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce' }, '#ai-gallery');
  const tile = page.getByRole('group', { name: 'AIGC 作品墙' }).getByRole('button', { name: '麦麦鹿 - IP', exact: true });
  await tile.tap();
  assert.equal(await page.locator('#ai-preview:modal .ai-preview-art img').getAttribute('src'), 'assets/aigc/maimai-deer-full.webp');
  await page.locator('.ai-preview-dismiss').tap();
  await page.waitForFunction(el => history.state?.aiTicket == null && document.activeElement === el,
    await tile.elementHandle());
});

test('opening a print shows the full artwork directly and preserves project switching and dismissal', async t => {
  const page = await open(t, { reducedMotion: 'no-preference' });
  const third = page.locator('.ai-showcase-cards > li').nth(2).getByRole('button', { name: '啾啾不同造型' });
  await third.press('Enter');
  const preview = page.locator('#ai-preview:modal');
  assert.equal(await preview.locator('h2').textContent(), '啾啾不同造型');
  assert.equal(await preview.locator('.ai-preview-art img').getAttribute('src'), 'assets/aigc/jiujiu-outfits-full.webp');
  assert.equal(await preview.getByRole('link', { name: '查看作品墙' }).count(), 0);
  assert.equal(await preview.locator('.ai-preview-cover, #ai-preview-description, .ai-preview-down').count(), 0);
  assert.ok(Math.abs((await preview.locator('.ai-preview-art img').boundingBox()).y) < 1);
  await preview.locator('.ai-preview-dismiss').click();
  await preview.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => history.state?.aiTicket == null);

  const cards = page.locator('button.ai-showcase-card');
  await cards.first().press('Enter');
  const nextTitle = await cards.nth(1).getAttribute('aria-label');
  assert.equal(await preview.locator('.ai-preview-next').evaluate(button => {
    button.click();
    return document.getElementById('ai-preview-title').textContent;
  }), nextTitle);
  assert.equal(await preview.locator('.ai-preview-dismiss').evaluate(button => {
    button.click();
    return button.closest('dialog').open;
  }), false);
  await page.waitForFunction(title =>
    history.state?.aiTicket == null && document.activeElement.getAttribute('aria-label') === title, nextTitle);

  await page.goForward();
  await preview.waitFor();
  assert.equal(await page.locator('#ai-preview-title').textContent(), nextTitle);
  await page.goBack();
  await preview.waitFor({ state: 'hidden' });
});

test('the header switches the AIGC artwork between night and day and remembers the day palette', async t => {
  const page = await open(t, { reducedMotion: 'reduce' });
  const toggle = page.getByRole('switch', { name: '夜间模式' });
  const ink = 'rgb(34, 34, 34)', white = 'rgb(255, 255, 255)';
  const night = {
    background: 'rgb(2, 0, 20)', title: white, year: 'rgba(255, 255, 255, 0.2)',
    hint: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.02))',
  };
  const day = {
    background: white, title: ink, year: 'rgba(0, 0, 0, 0.1)',
    hint: 'linear-gradient(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.1))',
  };
  async function checkPalette(expected) {
    await page.waitForFunction(({ background, title, year, hint }) => {
      const hero = document.getElementById('ai-showcase');
      return getComputedStyle(hero).backgroundColor === background
        && getComputedStyle(hero.querySelector('h1')).color === title
        && getComputedStyle(hero.querySelector('.ai-showcase-year')).color === year
        && getComputedStyle(hero.querySelector('.ai-showcase-hint')).backgroundImage === hint;
    }, expected, { timeout: 3000 });
    const cards = page.locator('.ai-showcase-cards .ai-photo-card');
    assert.deepEqual(await cards.evaluateAll(nodes => nodes.map(n =>
      getComputedStyle(n).boxShadow.includes('rgba(255, 255, 255, 0.1)'))),
    [expected === night, false, false, false, false]);
    assert.ok(await cards.locator('.ai-photo-caption').evaluateAll((captions, color) =>
      captions.every(n => getComputedStyle(n).color === color && getComputedStyle(n).fontWeight === '600'), ink));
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

test('the fifth print ends at the interactive wall after switching between works', async t => {
  const page = await open(t, { viewport: { width: 1440, height: 900 } });
  const prints = page.getByRole('list', { name: 'AIGC 作品' }).getByRole('button');
  const fifth = prints.nth(4);
  assert.equal(await fifth.getAttribute('aria-label'), '蝉镜交互数字人');
  await fifth.press('Enter');
  const preview = page.locator('#ai-preview:modal');
  const images = preview.locator('.ai-preview-art img');
  const sections = ['hero', 'employees', 'features', 'solutions', 'platform', 'deployment', 'teams', 'contact'];
  assert.deepEqual(await images.evaluateAll(nodes => nodes.map(img => img.getAttribute('src'))),
    sections.map(section => 'assets/aigc/chanjing-interactive-' + section + '.webp'));
  const enterWall = preview.getByRole('button', { name: /进入作品墙/ });
  assert.ok(await enterWall.isVisible());
  await preview.getByRole('button', { name: '麦麦鹿 - IP', exact: true }).click();
  assert.equal(await images.getAttribute('src'), 'assets/aigc/maimai-deer-full.webp');
  await preview.locator('.ai-preview-next').click();
  assert.equal(await images.count(), sections.length);
  await enterWall.click();
  await preview.waitFor({ state: 'hidden' });
  assert.equal(new URL(page.url()).hash, '#ai-wall');
  const tiles = page.getByRole('group', { name: 'AIGC 作品墙' }).getByRole('button');
  assert.equal(await tiles.count(), 6);
  assert.ok(await tiles.evaluateAll(buttons => buttons.every(button => {
    const box = button.getBoundingClientRect();
    return button.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
  })), 'all six covers can be clicked immediately on arrival');
  await tiles.last().click();
  assert.equal(await preview.locator('h2').textContent(), '贝贝龙 - IP');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => history.state?.aiTicket == null);
  await page.goBack();
  await enterWall.waitFor();
  await page.keyboard.press('Escape');
  await page.waitForFunction(card => history.state?.aiTicket == null && document.activeElement === card,
    await fifth.elementHandle());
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

  test(`the AIGC print fills the gallery, gathers into a tilting wall and scrolls back at ${viewport.width}px`, async t => {
    const page = await open(t, { viewport });
    const start = await snapshot(page);
    assert.ok(start.interactive && start.visible);
    const openingLength = await page.locator('#ai-gallery').evaluate(film =>
      film.getBoundingClientRect().top - document.getElementById('ai').getBoundingClientRect().top);
    assert.ok(Math.abs(openingLength - 2 * start.room[3]) < 2);
    await scrollEntry(page, .10);
    const held = await snapshot(page);
    sameBounds(held.print, start.print);
    assert.ok(held.interactive && held.visible);
    await scrollEntry(page, .48);
    const halfway = await snapshot(page);
    sameBounds(halfway.stage, halfway.room);
    assert.ok(halfway.print[2] > start.print[2] && halfway.print[2] < halfway.room[2]);

    await scrollEntry(page, .985);
    const edge = await snapshot(page);
    assert.ok(edge.visible && edge.sameImage);
    sameBounds(edge.print, edge.room);
    assert.equal(edge.crop, edge.wallCrop);
    await scrollEntry(page, 1);
    const full = await snapshot(page);
    assert.equal(full.visible, false);
    sameBounds(full.wall, edge.print);

    await scrollEntry(page, 2.1);
    assert.ok((await snapshot(page)).wall[2] < full.wall[2]);
    const wall = page.locator('.ai-wall-plane');
    const wallAngle = () => wall.evaluate(el => {
      const transform = getComputedStyle(el).transform;
      const matrix = new DOMMatrix(transform === 'none' ? undefined : transform);
      return Math.atan2(matrix.m23, matrix.m22) * 180 / Math.PI;
    });
    await scrollEntry(page, 2.47);
    const midTilt = await wallAngle();
    assert.ok(midTilt > 6 && midTilt < 10, 'the gathered wall tilts with the scroll');
    await scrollEntry(page, 2.84);
    assert.ok(Math.abs(await wallAngle() - 16) < .1);
    sameBounds((await snapshot(page)).stage, full.room);
    await scrollEntry(page, 3.35);
    const workflow = await page.locator('#ai-prototype').boundingBox();
    const opacity = await wall.evaluate(el => Number(getComputedStyle(el).opacity));
    assert.ok(workflow.y > full.room[1] && workflow.y < full.room[1] + full.room[3]);
    assert.ok(opacity > 0 && opacity < 1, 'the picture wall fades as the workflow enters');
    await scrollEntry(page, 2.47);
    assert.ok(Math.abs(await wallAngle() - midTilt) < .1);
    await scrollEntry(page, .48);
    sameBounds((await snapshot(page)).print, halfway.print);
    await scrollEntry(page, 0);
    const back = await snapshot(page);
    sameBounds(back.print, start.print);
    assert.ok(back.interactive && back.visible);

    await scrollEntry(page, .48);
    await page.setViewportSize({ width: viewport.width - 40, height: viewport.height - 28 });
    await page.waitForFunction(() => {
      const top = document.getElementById('theater').getBoundingClientRect().top;
      const first = document.getElementById('ai').getBoundingClientRect().top;
      const full = document.getElementById('ai-gallery').getBoundingClientRect().top;
      return Math.abs((top - first) / (full - first) - .48) < .005;
    }, null, { timeout: 3500 });
  });
}

test('reduced motion dissolves the stack in place, and the gallery fragment opens directly', async t => {
  const page = await open(t, { reducedMotion: 'reduce' }, '#ai-gallery');
  await page.waitForFunction(() => document.getElementById('ai-showcase').inert);
  assert.equal((await snapshot(page)).visible, false);
  await scrollEntry(page, 0);
  const start = await snapshot(page);
  await scrollEntry(page, .5);
  const mid = await snapshot(page);
  sameBounds(mid.print, start.print);
  sameBounds(mid.stage, mid.room);
  assert.ok(mid.opacity > .2 && mid.opacity < .8);
});
