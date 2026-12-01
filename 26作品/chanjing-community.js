function mountCommunityPortraits(stage) {
  const clips = stage.querySelectorAll('.cc-portrait video');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = null;

  function stop(video = current) {
    if (!video || current !== video) return;
    current = null;
    video.removeAttribute('data-playing');
    video.pause();
  }

  function play(video) {
    if (reducedMotion.matches || document.hidden || current === video) return;
    stop();
    current = video;
    video.removeAttribute('data-settling');
    video.currentTime = 0;
    video.play().catch(() => { if (video.paused) stop(video); });
  }

  for (const video of clips) {
    const card = video.parentElement;
    card.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') play(video);
    });
    card.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch') stop(video);
    });
    card.addEventListener('focus', () => { if (card.matches(':focus-visible')) play(video); });
    card.addEventListener('blur', () => stop(video));
    card.addEventListener('click', () => play(video));
    video.addEventListener('playing', () => {
      if (current === video) video.setAttribute('data-playing', '');
    });
    video.addEventListener('timeupdate', () => {
      if (current === video && video.duration - video.currentTime < .60) {
        video.setAttribute('data-settling', '');
      }
    });
    video.addEventListener('ended', () => stop(video));
    video.addEventListener('error', () => stop(video));
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) stop();
    else if (!reducedMotion.matches) {
      for (const video of clips) video.preload = 'auto';
    }
  });
  observer.observe(stage);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) stop(); });
}

const communityCursorTravelMs = 300;

function mountCommunityDemoCursor(preview, reducedMotion, onTrackingChange) {
  const layer = preview.querySelector('.cc-demo-cursor');
  const point = layer.querySelector('.cc-cursor-point');
  const ripple = layer.querySelector('.cc-cursor-ripple');
  preview.style.setProperty('--cursor-travel', communityCursorTravelMs + 'ms');
  let timer;
  let movement;
  let position;
  let lastPointerMove = -Infinity;

  function relativeToLayer(x, y) {
    const bounds = layer.getBoundingClientRect();
    return [(x - bounds.left) / bounds.width * 100, (y - bounds.top) / bounds.height * 100];
  }

  function place(at) {
    position = at;
    point.style.transform = `translate(${at[0]}cqw, ${at[1]}cqh)`;
  }

  function pulse(at = position) {
    ripple.style.left = at[0] + '%';
    ripple.style.top = at[1] + '%';
    for (const animation of ripple.getAnimations()) animation.cancel();
    const frames = reducedMotion.matches ? [{ opacity: 1 }, { opacity: 0 }] : [
      { opacity: .95, transform: 'scale(.85)' }, { opacity: 0, transform: 'scale(2.2)' },
    ];
    ripple.animate(frames, { duration: reducedMotion.matches ? 120 : communityCursorTravelMs, easing: 'ease-out' });
  }

  function cancel() {
    clearTimeout(timer);
    if (movement) movement.onfinish = null;
    movement = null;
  }

  function hide() {
    cancel();
    if (preview.dataset.cursor === 'tour') delete preview.dataset.cursor;
  }

  // The last 300 ms of each hold are the approach. The UI reacts at arrival.
  function approach(target, delay, arrive) {
    cancel();
    if (reducedMotion.matches) return;
    function start() {
      // A parked mouse can watch the loop; a moving or pressed pointer keeps control.
      if (preview.dataset.cursor === 'mouse'
        && (performance.now() - lastPointerMove < communityCursorTravelMs || preview.matches(':active'))) {
        timer = setTimeout(start, communityCursorTravelMs);
        return;
      }
      preview.dataset.cursor = 'tour';
      if (target instanceof Element) {
        const rect = target.getBoundingClientRect();
        place(relativeToLayer(rect.left + rect.width / 2, rect.top + rect.height / 2));
      } else {
        place(target);
      }
      movement = point.getAnimations().find(animation => animation.transitionProperty === 'transform');
      if (movement) movement.onfinish = arrive;
      else timer = setTimeout(arrive, communityCursorTravelMs);
    }
    timer = setTimeout(start, Math.max(0, delay - communityCursorTravelMs));
  }

  function track(event) {
    if (event.pointerType === 'touch' || !event.isPrimary || !layer.clientWidth) return;
    const takingOver = preview.dataset.cursor !== 'mouse';
    preview.dataset.cursor = 'mouse';
    lastPointerMove = performance.now();
    place(relativeToLayer(event.clientX, event.clientY));
    if (takingOver) {
      cancel();
      onTrackingChange(true);
    }
  }

  function release() {
    if (preview.dataset.cursor !== 'mouse') return;
    delete preview.dataset.cursor;
    onTrackingChange(false);
  }

  preview.addEventListener('pointerenter', track);
  preview.addEventListener('pointermove', track, { passive: true });
  preview.addEventListener('pointerdown', track, true);
  preview.addEventListener('pointerleave', release);
  preview.addEventListener('pointercancel', release);
  preview.addEventListener('click', event => {
    if (event.detail && event.button === 0 && layer.clientWidth) pulse(relativeToLayer(event.clientX, event.clientY));
  }, true);
  return { approach, cancel, hide, pulse };
}

function mountCommunityLegacyDemo(preview) {
  const artwork = [...preview.querySelectorAll('img')];
  const inputSpot = preview.querySelector('.cc-legacy-input-spot');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let inputVisible = false;
  let running = false;
  const cursor = mountCommunityDemoCursor(preview, reducedMotion, () => schedule());

  function schedule(delay) {
    if (!running || preview.matches(':focus-visible')) return;
    const expanded = preview.getAttribute('aria-expanded') === 'true';
    const hold = expanded ? 2000 : 1000;
    cursor.approach(expanded ? [45, 13] : inputSpot, delay ?? communityCursorTravelMs + hold, () => {
      cursor.pulse();
      preview.setAttribute('aria-expanded', String(!expanded));
      schedule();
    });
  }

  function syncPlayback() {
    const shouldRun = inputVisible && !document.hidden && !reducedMotion.matches
      && artwork.every(image => image.complete && image.naturalWidth);
    if (running === shouldRun) return;
    running = shouldRun;
    cursor.hide();
    preview.toggleAttribute('data-running', running);
    preview.setAttribute('aria-expanded', 'false');
    if (running) schedule(communityCursorTravelMs);
  }

  const observer = new IntersectionObserver(([entry]) => {
    inputVisible = entry.intersectionRatio >= .85;
    syncPlayback();
  }, { threshold: .85 });
  observer.observe(inputSpot);
  artwork.forEach(image => image.addEventListener('load', syncPlayback, { once: true }));
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);

  preview.addEventListener('focus', () => { if (preview.matches(':focus-visible')) cursor.hide(); });
  preview.addEventListener('blur', () => schedule());
  preview.addEventListener('click', () => {
    cursor.hide();
    preview.setAttribute('aria-expanded', String(preview.getAttribute('aria-expanded') !== 'true'));
    schedule();
  });
}

function mountCommunityCurrentDemo(preview, typeStrip) {
  const live = preview.querySelector('.cc-current-live');
  const scroller = live.querySelector('.cc-current-scroll');
  const gallery = live.querySelector('.cc-current-gallery');
  const heading = live.querySelector('.cc-current-heading img');
  const expanded = live.querySelector('.cc-current-expanded');
  const dock = live.querySelector('.cc-current-dock');
  const tabs = [...preview.querySelectorAll('[role="tab"]')];
  const forms = [...preview.querySelectorAll('[data-form]')];
  const panel = preview.querySelector('[role="tabpanel"]');
  const prompt = preview.querySelector('textarea');
  const shortcuts = preview.querySelector('.cc-current-shortcuts');
  const more = preview.querySelector('.cc-current-more');
  const options = preview.querySelector('.cc-current-options');
  const selection = preview.querySelector('.cc-current-selection');
  const sample = preview.querySelector('.cc-current-sample');
  const result = sample.querySelector('.cc-current-result');
  const dialogueResult = result.getAttribute('src');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const drafts = {};
  const placeholders = {
    video: '输入想法或上传参考', avatar: '描述数字人形象的人物细节、背景与口播姿势',
    image: '描述你想生成的图片', agent: '输入想法、剧本或上传参考',
  };
  const tour = [
    { mode: 'video', hold: 1400 }, { browse: true, hold: 2000 }, { sample: true, hold: 1600 },
    { mode: 'avatar', hold: 1800 }, { mode: 'image', hold: 1700 }, { mode: 'agent', hold: 1700 },
  ];
  let step = 0;
  let scrollFrame = 0;
  let visible = false;
  let hoveringTypes = false;
  let loading = false;
  const cursor = mountCommunityDemoCursor(preview, reduced, tracking => {
    if (tracking) {
      stopMotion();
      setDocked(scroller.scrollTop > scroller.clientHeight * .05);
    }
    schedule(2000);
  });

  function setMenu(open) {
    more.setAttribute('aria-expanded', String(open));
    options.hidden = !open;
  }

  function showSample(chip) {
    shortcuts.querySelector('[data-preview]')?.removeAttribute('data-preview');
    sample.toggleAttribute('data-open', !!chip);
    if (!chip) return;
    const dialogue = chip === shortcuts.firstElementChild;
    chip.setAttribute('data-preview', '');
    sample.toggleAttribute('data-cover', !dialogue);
    sample.querySelector('.cc-current-sample-label').textContent = chip.textContent;
    result.setAttribute('src', dialogue ? dialogueResult : chip.querySelector('img').getAttribute('src'));
    const bounds = preview.getBoundingClientRect();
    const target = chip.getBoundingClientRect();
    const center = (target.left + target.width / 2 - bounds.left) / bounds.width;
    sample.style.setProperty('--sample-x', center * 100 + '%');
  }

  function showMode(mode) {
    showSample(null);
    setMenu(false);
    drafts[preview.dataset.mode] = prompt.value;
    preview.dataset.mode = mode;
    const activeTab = tabs.find(tab => tab.dataset.tab === mode);
    panel.setAttribute('aria-labelledby', activeTab.id);
    for (const tab of tabs) {
      tab.tabIndex = tab === activeTab ? 0 : -1;
      tab.setAttribute('aria-selected', String(tab === activeTab));
    }
    for (const form of forms) {
      const active = form.dataset.form === mode;
      form.toggleAttribute('data-active', active);
      if (active && heading.src !== form.src) heading.src = form.src;
    }
    shortcuts.inert = mode !== 'video';
    prompt.placeholder = placeholders[mode];
    prompt.value = drafts[mode] || '';
  }

  function setDocked(docked) {
    if (expanded.inert === docked) return;
    if (docked) {
      showSample(null);
      setMenu(false);
      hoveringTypes = false;
      if (expanded.contains(document.activeElement)) scroller.focus({ preventScroll: true });
    }
    expanded.inert = docked;
    dock.inert = !docked;
    preview.toggleAttribute('data-docked', docked);
  }

  function stopMotion() {
    cursor.cancel();
    cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
  }

  // The tour and native wheel/touch scrolling share the same scroll position.
  function moveFeed(browse, done) {
    stopMotion();
    const start = scroller.scrollTop;
    const target = browse ? gallery.offsetTop - scroller.clientHeight * .06929 : 0;
    setDocked(browse);
    if (reduced.matches || Math.abs(target - start) < 1) {
      scroller.scrollTop = target;
      done();
      return;
    }
    const began = performance.now();
    function move(now) {
      const t = Math.min(1, (now - began) / 500);
      scroller.scrollTop = start + (target - start) * t * t * (3 - 2 * t);
      if (t < 1) scrollFrame = requestAnimationFrame(move);
      else { scrollFrame = 0; done(); }
    }
    scrollFrame = requestAnimationFrame(move);
  }

  function schedule(hold = tour[step].hold) {
    cursor.cancel();
    const focus = document.activeElement;
    if (live.hidden || !visible || scrollFrame || hoveringTypes || reduced.matches || document.hidden
      || !options.hidden || focus === prompt || (focus !== scroller && live.contains(focus) && focus.matches(':focus-visible'))) return;
    if (expanded.inert) {
      cursor.approach(dock, hold, () => {
        cursor.pulse();
        moveFeed(false, () => schedule(650));
      });
      return;
    }
    const nextIndex = (step + 1) % tour.length;
    const next = tour[nextIndex];
    const target = next.mode ? tabs.find(tab => tab.dataset.tab === next.mode)
      : next.sample ? shortcuts.firstElementChild : [69, 72];
    cursor.approach(target, hold, () => {
      step = nextIndex;
      if (next.browse) {
        moveFeed(true, schedule);
      } else {
        if (next.sample) showSample(target);
        else {
          cursor.pulse();
          showMode(next.mode);
        }
        schedule();
      }
    });
  }

  function manualInput() {
    stopMotion();
    cursor.hide();
    schedule(2000);
  }

  function selectType(chip) {
    setMenu(false);
    const selected = chip.getAttribute('aria-pressed') !== 'true';
    for (const button of shortcuts.querySelectorAll('[aria-pressed]')) {
      button.setAttribute('aria-pressed', String(selected && button === chip));
    }
    selection.hidden = !selected;
    selection.textContent = chip.textContent;
    showSample(selected ? chip : null);
    manualInput();
  }

  for (const source of typeStrip.querySelectorAll('.cc-chip')) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.setAttribute('aria-pressed', 'false');
    chip.append(source.querySelector('img').cloneNode(), source.textContent.trim());
    const option = chip.cloneNode(true);
    option.removeAttribute('aria-pressed');
    more.before(chip);
    options.append(option);
    chip.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch' && options.hidden && !scrollFrame) showSample(chip);
    });
    chip.addEventListener('focus', () => { if (chip.matches(':focus-visible')) showSample(chip); });
    chip.addEventListener('click', () => selectType(chip));
    option.addEventListener('click', () => {
      chip.focus({ preventScroll: true });
      selectType(chip);
    });
  }
  shortcuts.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || scrollFrame) return;
    hoveringTypes = true;
    schedule();
  });
  shortcuts.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    hoveringTypes = false;
    showSample(null);
    schedule();
  });
  more.addEventListener('pointerenter', () => showSample(null));
  more.addEventListener('click', () => {
    showSample(null);
    setMenu(options.hidden);
    manualInput();
  });

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => {
      step = tour.findIndex(item => item.mode === tab.dataset.tab);
      showMode(tab.dataset.tab);
      manualInput();
    });
    tab.addEventListener('keydown', event => {
      const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      const next = tabs[(keys[event.key] + tabs.length) % tabs.length];
      next.focus({ preventScroll: true });
      next.click();
    });
  }
  scroller.addEventListener('scroll', () => {
    if (!scrollFrame) setDocked(scroller.scrollTop > scroller.clientHeight * .05);
  }, { passive: true });
  for (const event of ['wheel', 'touchstart', 'touchmove', 'pointerdown']) {
    scroller.addEventListener(event, manualInput, { passive: true });
  }
  scroller.addEventListener('keydown', event => {
    if (event.target === scroller) manualInput();
  });
  dock.addEventListener('click', () => {
    setDocked(false);
    prompt.focus({ preventScroll: true });
    moveFeed(false, schedule);
  });
  preview.addEventListener('focusin', event => {
    if (event.target !== scroller) manualInput();
  });
  preview.addEventListener('focusout', event => {
    if (!shortcuts.contains(event.relatedTarget)) showSample(null);
    if (!preview.contains(event.relatedTarget)) setMenu(false);
    queueMicrotask(() => schedule(2000));
  });
  preview.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || (options.hidden && !sample.hasAttribute('data-open'))) return;
    event.stopPropagation();
    if (!options.hidden) more.focus({ preventScroll: true });
    setMenu(false);
    showSample(null);
    schedule(2000);
  });
  document.addEventListener('pointerdown', event => {
    if (shortcuts.contains(event.target) || options.contains(event.target)) return;
    showSample(null);
    if (!options.hidden) { setMenu(false); schedule(2000); }
  });

  async function prepare() {
    if (loading || !live.hidden) return;
    loading = true;
    const assets = [...live.querySelectorAll('img')];
    assets.forEach(image => { image.loading = 'eager'; });
    try {
      await Promise.all(assets.map(image => image.decode()));
      showMode('video');
      live.hidden = false;
      schedule();
    } catch {
      // Keep the complete original still if a required image is unavailable.
    } finally {
      loading = false;
    }
  }
  function resetPlayback() {
    stopMotion();
    cursor.hide();
    hoveringTypes = false;
    if (live.contains(document.activeElement)) return;
    step = 0;
    scroller.scrollTop = 0;
    setDocked(false);
    showMode('video');
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    if (visible) prepare();
    else resetPlayback();
    schedule();
  }, { threshold: [0, .25] });
  observer.observe(preview);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) resetPlayback();
    else schedule();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) resetPlayback();
    schedule();
  });
}

function roundedModePath(points) {
  let path = 'M' + points[0].join(' ');
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [beforeX, beforeY] = points[i - 1];
    const [afterX, afterY] = points[i + 1];
    const radius = Math.min(6, Math.hypot(beforeX - x, beforeY - y) / 2, Math.hypot(afterX - x, afterY - y) / 2);
    path += ' L' + [x + Math.sign(beforeX - x) * radius, y + Math.sign(beforeY - y) * radius].join(' ');
    path += ' Q' + x + ' ' + y + ' ' + [x + Math.sign(afterX - x) * radius, y + Math.sign(afterY - y) * radius].join(' ');
  }
  return path + ' L' + points.at(-1).join(' ');
}

function layoutModeConnectors(mode) {
  const svg = mode.querySelector('.cc-mode-links');
  const bounds = svg.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const screen = mode.querySelector('.cc-mode-screen');
  const image = screen.querySelector('img');
  const frame = screen.getBoundingClientRect();
  const shot = image.getBoundingClientRect();
  const note = mode.querySelector('.cc-mode-note').getBoundingClientRect();
  svg.setAttribute('viewBox', [0, 0, bounds.width, bounds.height].join(' '));

  for (const line of svg.querySelectorAll('[data-branch]')) {
    const branch = line.dataset.branch;
    const port = mode.querySelector('button[data-branch="' + branch + '"] .cc-mode-port').getBoundingClientRect();
    // Source points are pixels in each uncropped Figma image. Ports follow the rotated cards.
    const [pixelX, pixelY] = line.dataset.source.split(' ').map(Number);
    const x = shot.left + shot.width * pixelX / Number(image.getAttribute('width'));
    const y = shot.top + shot.height * pixelY / Number(image.getAttribute('height'));
    let endX = port.x, endY = port.y;
    let bends;
    if (branch === 'top' && note.right < frame.left) {
      // In short landscape layouts the note sits to the left of the screenshot.
      endX = note.right;
      endY = note.top + note.height / 2;
      const gutter = (endX + frame.left) / 2;
      bends = [[x, frame.top - 8], [gutter, frame.top - 8], [gutter, endY]];
    } else if (branch === 'top') {
      const above = (frame.top + endY) / 2;
      bends = [[x, above], [endX, above]];
    } else if (branch === 'left' && endX < frame.left - 6) {
      bends = [[endX, y]];
    } else {
      const below = Math.min(endY - 4, (frame.bottom + endY) / 2);
      const gutter = frame.left - 6;
      bends = branch === 'left'
        ? [[gutter, y], [gutter, below], [endX, below]]
        : [[x, below], [endX, below]];
    }
    const points = [[x, y], ...bends, [endX, endY]].map(([px, py]) => [px - bounds.left, py - bounds.top]);
    const path = roundedModePath(points);
    for (const stroke of line.querySelectorAll('path')) stroke.setAttribute('d', path);
    const dot = line.querySelector('circle');
    dot.setAttribute('cx', endX - bounds.left);
    dot.setAttribute('cy', endY - bounds.top);
  }
}

function mountCommunityModes(story) {
  const stage = story.querySelector('.cc-mode-stage');
  const canvas = story.querySelector('.cc-mode-canvas');
  const modes = [...canvas.querySelectorAll('.cc-mode')];
  const theater = story.closest('#theater');
  const switcher = theater?.querySelector('#projectSwitch');
  const scroller = theater ?? window;
  let activeMode = -1;
  let frame;

  function cardFor(target) {
    const part = target?.closest?.('[data-branch]');
    if (part?.closest('.cc-mode') !== modes[activeMode]) return null;
    if (!part || part.matches('button')) return part;
    return part.closest('.cc-mode').querySelector('button[data-branch="' + part.dataset.branch + '"]');
  }

  function highlight(card) {
    const mode = modes[activeMode];
    if (!mode) return;
    const next = card ?? mode.querySelector('.cc-mode-note');
    const previous = mode.querySelector('button[aria-pressed="true"]');
    if (previous === next) return;
    previous?.setAttribute('aria-pressed', 'false');
    next.setAttribute('aria-pressed', 'true');
  }

  function keyboardCard() {
    return document.activeElement?.matches(':focus-visible') ? cardFor(document.activeElement) : null;
  }
  canvas.addEventListener('pointerover', event => {
    if (event.pointerType !== 'touch') highlight(cardFor(event.target) ?? keyboardCard());
  });
  canvas.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch') highlight(keyboardCard());
  });
  canvas.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) highlight(cardFor(event.target));
  });
  canvas.addEventListener('focusout', event => {
    if (!cardFor(event.relatedTarget)) highlight(null);
  });
  stage.addEventListener('click', event => {
    const card = cardFor(event.target);
    const deselect = event.pointerType === 'touch' && card?.getAttribute('aria-pressed') === 'true';
    highlight(deselect ? null : card);
  });

  function updateMode() {
    frame = undefined;
    const track = story.getBoundingClientRect();
    const screen = stage.getBoundingClientRect();
    const step = (track.height - screen.height) / modes.length;
    if (step <= 0) return;
    const next = Math.min(modes.length - 1, Math.max(0, Math.floor((screen.top - track.top) / step)));
    if (next === activeMode) return;
    highlight(null);
    activeMode = next;
    modes.forEach((mode, index) => { mode.inert = index !== next; });
    highlight(null);
  }

  function queueUpdate() {
    frame ??= requestAnimationFrame(updateMode);
  }

  function fitStage() {
    story.style.setProperty('--mode-top', (switcher?.offsetHeight ?? 0) + 'px');
    if (canvas.offsetHeight) {
      canvas.style.setProperty('--mode-fit', Math.min(1, stage.clientHeight / canvas.offsetHeight));
      modes.forEach(layoutModeConnectors);
    }
    queueUpdate();
  }

  story.style.setProperty('--mode-count', modes.length);
  story.setAttribute('data-pinned', '');
  fitStage();
  updateMode();
  const observer = new ResizeObserver(fitStage);
  observer.observe(stage);
  observer.observe(canvas);
  for (const part of canvas.querySelectorAll('.cc-mode-note, .cc-mode-diagram, .cc-mode-screen, .cc-mode-detail')) observer.observe(part);
  if (switcher) observer.observe(switcher);
  scroller.addEventListener('scroll', queueUpdate, { passive: true });

  // Existing links to individual headings should open their position in the pinned sequence.
  if (!theater) {
    function followHeading() {
      const index = modes.findIndex(mode => '#' + mode.getAttribute('aria-labelledby') === location.hash);
      if (index < 0) return;
      const step = (story.offsetHeight - stage.offsetHeight) / modes.length;
      window.scrollBy({ top: story.getBoundingClientRect().top + (index + .25) * step, behavior: 'instant' });
      queueUpdate();
    }
    window.addEventListener('hashchange', followHeading);
    if (document.readyState === 'complete') followHeading();
    else window.addEventListener('load', followHeading, { once: true });
  }
}

function mountCommunityTypeExamples(demo) {
  const chips = [...demo.querySelectorAll('.cc-chip')];
  const defaultChip = demo.querySelector('.cc-chip[data-default]') ?? chips[0];
  const slot = demo.querySelector('.cc-example-slot');
  const example = slot.querySelector('.cc-example');
  const clips = [...example.querySelectorAll('video')];
  const more = demo.querySelector('.cc-more');
  const list = demo.querySelector('.cc-type-list');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let activeChip;
  let activeClip;
  let hoveredPreview;
  let posterTimer;
  let inView = false;

  function positionExample() {
    if (!activeChip) return;
    const button = activeChip.getBoundingClientRect();
    const bounds = slot.getBoundingClientRect();
    if (bounds.width) {
      const center = (button.left + button.width / 2 - bounds.left) / bounds.width;
      slot.style.setProperty('--sample-center', center * 100 + '%');
    }
  }

  function closeExample() {
    clearTimeout(posterTimer);
    if (!activeChip) return;
    activeClip.pause();
    activeClip.hidden = true;
    activeChip.setAttribute('aria-expanded', 'false');
    activeChip = null;
    activeClip = null;
    example.removeAttribute('data-open');
    example.setAttribute('aria-hidden', 'true');
  }

  function canPlay(clip) {
    return clip && clip === activeClip && inView && !document.hidden && !reduced.matches;
  }

  function finishExample(clip) {
    if (!canPlay(clip)) return;
    if (hoveredPreview === activeChip || hoveredPreview === example || activeChip.matches(':focus-visible')) {
      if (clip.ended) playActive();
      else holdPoster(clip);
      return;
    }
    const next = (chips.indexOf(activeChip) + 1) % chips.length;
    showExample(chips[next]);
  }

  function holdPoster(clip) {
    if (!canPlay(clip)) return;
    clearTimeout(posterTimer);
    posterTimer = setTimeout(() => finishExample(clip), 4000);
  }

  function playActive() {
    const clip = activeClip;
    if (!canPlay(clip) || !clip.paused) return;
    clip.play().catch(error => {
      if (error.name !== 'AbortError') holdPoster(clip);
    });
  }

  function showExample(chip) {
    if (activeChip === chip) {
      playActive();
      return;
    }
    closeExample();
    activeChip = chip;
    activeClip = clips.find(clip => clip.id === chip.getAttribute('aria-controls'));
    activeClip.hidden = false;
    positionExample();
    chip.setAttribute('aria-expanded', 'true');
    example.setAttribute('aria-hidden', 'false');
    example.setAttribute('data-open', '');
    activeClip.currentTime = 0;
    playActive();
  }

  function showDefault() {
    if (!activeChip && inView && !document.hidden && list.hidden) showExample(defaultChip);
  }

  for (const clip of clips) {
    clip.addEventListener('ended', () => finishExample(clip));
    clip.addEventListener('error', () => holdPoster(clip));
    clip.addEventListener('playing', () => {
      if (clip === activeClip) clearTimeout(posterTimer);
    });
  }

  for (const target of [...chips, example]) {
    target.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch' || !list.hidden) return;
      hoveredPreview = target;
      if (target !== example) showExample(target);
    });
    target.addEventListener('pointerleave', () => {
      if (hoveredPreview === target) hoveredPreview = null;
    });
  }

  function setListOpen(open) {
    if (open) closeExample();
    more.setAttribute('aria-expanded', String(open));
    list.hidden = !open;
  }

  for (const chip of chips) {
    chip.addEventListener('focus', () => {
      if (chip.matches(':focus-visible') && list.hidden) showExample(chip);
    });
    chip.addEventListener('click', event => {
      setListOpen(false);
      if (event.pointerType === 'touch' && activeChip === chip) closeExample();
      else showExample(chip);
    });

    const option = document.createElement('button');
    option.type = 'button';
    option.append(chip.querySelector('img').cloneNode(), chip.textContent.trim());
    option.addEventListener('click', () => {
      setListOpen(false);
      chip.focus({ preventScroll: true });
      showExample(chip);
    });
    list.append(option);
  }
  more.addEventListener('pointerenter', showDefault);
  more.addEventListener('focus', showDefault);
  more.addEventListener('click', () => {
    setListOpen(list.hidden);
    if (list.hidden) showDefault();
  });

  function resetExample() {
    setListOpen(false);
    showDefault();
  }
  document.addEventListener('pointerdown', event => {
    if (!activeChip && list.hidden) return;
    if (!demo.contains(event.target) || !event.target.closest('button, .cc-example, .cc-type-list')) resetExample();
  });
  demo.addEventListener('focusout', event => {
    if (!demo.contains(event.relatedTarget) && (activeChip || !list.hidden)) resetExample();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || (!activeChip && list.hidden)) return;
    if (!demo.contains(event.target) && !demo.matches(':hover')) return;
    event.stopPropagation();
    if (!list.hidden) more.focus({ preventScroll: true });
    setListOpen(false);
    closeExample();
  }, true);

  function syncVisibility() {
    if (inView && !document.hidden) {
      if (activeChip) playActive();
      else showDefault();
    } else {
      hoveredPreview = null;
      setListOpen(false);
      closeExample();
    }
  }
  document.addEventListener('visibilitychange', syncVisibility);
  reduced.addEventListener('change', () => {
    clearTimeout(posterTimer);
    if (!activeClip) return;
    if (reduced.matches) { activeClip.pause(); activeClip.currentTime = 0; }
    else playActive();
  });
  new ResizeObserver(positionExample).observe(slot);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncVisibility();
  }).observe(demo);
}

function mountChanjingCommunity(root = document) {
  const article = root.querySelector('.chanjing-community');
  if (!article || article.hasAttribute('data-examples-ready')) return;
  article.setAttribute('data-examples-ready', '');

  const portraits = article.querySelector('.cc-launch-art');
  if (portraits) mountCommunityPortraits(portraits);
  const legacyDemo = article.querySelector('.cc-legacy-demo');
  if (legacyDemo) mountCommunityLegacyDemo(legacyDemo);
  const currentDemo = article.querySelector('.cc-current-demo');
  if (currentDemo) mountCommunityCurrentDemo(currentDemo, article.querySelector('.cc-type-strip'));
  const modes = article.querySelector('.cc-mode-story');
  if (modes) mountCommunityModes(modes);

  article.querySelectorAll('.cc-flip-card').forEach(card => {
    const toggle = card.querySelector('.cc-sticky-toggle');
    const [front, back] = card.querySelectorAll('.cc-sticky-face');

    function showBack(visible) {
      toggle.setAttribute('aria-expanded', String(visible));
      front.inert = visible;
      back.inert = !visible;
    }

    toggle.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') showBack(true);
    });
    toggle.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') showBack(false);
    });
    toggle.addEventListener('click', () => showBack(back.inert));
  });

  mountCommunityTypeExamples(article.querySelector('.cc-types-demo'));

  const copy = article.querySelector('.cc-copy');
  const description = article.querySelector('.cc-visual-description');
  const originalLabel = copy.textContent;
  let feedbackTimer;
  copy.addEventListener('click', async () => {
    const text = [...description.querySelectorAll('li')].map(item => item.textContent).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(description);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      const copied = document.execCommand('copy');
      if (copied) selection.removeAllRanges();
      copy.textContent = copied ? '已复制' : '已选中，可手动复制';
    }
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => { copy.textContent = originalLabel; }, 2200);
  });
}

mountChanjingCommunity();
