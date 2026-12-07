function mountChanjingSteps(root = document) {
  const flow = root.querySelector('.chanjing-flow');
  if (!flow || flow.hasAttribute('data-scroll-preview')) return;

  const list = flow.querySelector('.chanjing-steps');
  const steps = Array.from(list.children);
  const preview = document.createElement('div');
  preview.className = 'chanjing-step-preview';
  preview.setAttribute('aria-hidden', 'true');

  const visuals = steps.map((step, index) => {
    const visual = step.querySelector('.chanjing-step-visual').cloneNode(true);
    visual.hidden = index !== 0;
    visual.querySelector('img').loading = 'eager';
    return visual;
  });
  preview.append(...visuals);
  list.before(preview);
  flow.setAttribute('data-scroll-preview', '');

  const theater = flow.closest('#theater');
  const scrollContainer = theater ?? window;
  let active = 0;
  let frame;

  function updatePreview() {
    frame = undefined;
    if (!preview.getClientRects().length) return;

    const viewport = theater?.getBoundingClientRect();
    const activationY = (viewport?.top ?? 0) + (viewport?.height ?? window.innerHeight) * .36;
    const next = Math.max(0, steps.findLastIndex(step => step.getBoundingClientRect().top <= activationY));
    if (next === active) return;

    visuals[active].hidden = true;
    visuals[next].hidden = false;
    active = next;
  }

  function queueUpdate() {
    frame ??= requestAnimationFrame(updatePreview);
  }

  scrollContainer.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  new ResizeObserver(queueUpdate).observe(flow);
  queueUpdate();
}

function mountChanjingResult(root = document) {
  const result = root.querySelector('.chanjing-result-phones');
  if (!result) return;

  const device = result.querySelector('.chanjing-task-device');
  const home = device.querySelector('.chanjing-task-home');
  const trigger = device.querySelector('.chanjing-task-trigger');
  const overlay = device.querySelector('.chanjing-task-overlay');
  const close = overlay.querySelector('.chanjing-task-close');
  const list = overlay.querySelector('.chanjing-task-list');
  const video = result.querySelector('.chanjing-result-video');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let taskScrollFrame;
  video.controls = video.hasAttribute('src');

  function stopTaskScroll() {
    if (taskScrollFrame === undefined) return;
    cancelAnimationFrame(taskScrollFrame);
    taskScrollFrame = undefined;
  }

  function startTaskScroll() {
    stopTaskScroll();
    if (reducedMotion.matches) return;

    const startTime = performance.now() + 600;
    const pixelsPerSecond = 66;
    let lastPosition = list.scrollTop;

    function advanceTaskScroll(time) {
      taskScrollFrame = undefined;
      if (reducedMotion.matches || list.scrollTop !== lastPosition) return;

      const bottom = list.scrollHeight - list.clientHeight;
      const elapsed = Math.max(0, time - startTime);
      const position = Math.min(bottom, Math.round(elapsed * pixelsPerSecond / 1000));
      if (position !== lastPosition) {
        list.scrollTop = position;
        lastPosition = list.scrollTop;
      }
      if (position < bottom) taskScrollFrame = requestAnimationFrame(advanceTaskScroll);
    }

    taskScrollFrame = requestAnimationFrame(advanceTaskScroll);
  }

  function closeSheet(restoreFocus = true) {
    stopTaskScroll();
    overlay.hidden = true;
    home.inert = false;
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', () => {
    device.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    trigger.setAttribute('aria-expanded', 'true');
    home.inert = true;
    overlay.hidden = false;
    list.scrollTop = 0;
    close.focus({ preventScroll: true });
    startTaskScroll();
  });
  list.addEventListener('wheel', stopTaskScroll, { passive: true });
  list.addEventListener('pointerdown', stopTaskScroll, { passive: true });
  list.addEventListener('focusin', stopTaskScroll);
  close.addEventListener('click', () => closeSheet());
  overlay.querySelector('.chanjing-task-shade').addEventListener('click', () => closeSheet());
  overlay.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    closeSheet();
  });
  for (const view of list.querySelectorAll('.chanjing-task-view')) {
    view.addEventListener('click', () => {
      closeSheet(false);
      video.focus({ preventScroll: true });
      video.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      if (video.controls) video.play().catch(() => {});
    });
  }
}

function mountShowcaseWalls(root = document) {
  root.querySelectorAll('.showcase-wall:not([data-interactive])').forEach(enableShowcaseWall);
}

function enableShowcaseWall(wall) {
  wall.setAttribute('data-interactive', '');

  const plane = wall.firstElementChild;
  const hasExtendedPhoneArt = wall.classList.contains('chanjing-wall');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pinned = false;
  let x = 0;
  let y = 0;
  let frame = 0;

  function render() {
    frame = 0;
    const cropX = Math.max(0, (plane.offsetWidth - wall.clientWidth) / 2);
    const cropY = Math.max(0, (plane.offsetHeight - wall.clientHeight) / 2);
    // The Chanjing phone collage extends beyond its plane, including a featured lower-right card.
    const phoneScale = hasExtendedPhoneArt ? plane.offsetWidth / 1440 : 0;
    const dx = -x * (cropX + (x > 0 ? 378 : 80) * phoneScale);
    const dy = -y * (cropY + (y > 0 ? 418 : 80) * phoneScale);
    const tilt = hasExtendedPhoneArt && !reducedMotion.matches ? 2.4 : 0;
    plane.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotateX(${-y * tilt}deg) rotateY(${x * tilt}deg)`;
  }

  function setView(nextX, nextY) {
    x = nextX;
    y = nextY;
    if (!frame) frame = requestAnimationFrame(render);
  }

  function pointerAxis(position, start, size) {
    // Reach the outer cards before the pointer hits the rounded edge.
    return Math.max(-1, Math.min(1, ((position - start) / size - .5) / .42));
  }

  wall.addEventListener('pointermove', event => {
    if (pinned || event.pointerType === 'touch') return;
    const bounds = wall.getBoundingClientRect();
    const horizontal = pointerAxis(event.clientX, bounds.left, bounds.width);
    const vertical = pointerAxis(event.clientY, bounds.top, bounds.height);
    if (hasExtendedPhoneArt && reducedMotion.matches) {
      const corner = horizontal > .6 && vertical > .6 ? 1 : 0;
      setView(corner, corner);
    } else {
      setView(horizontal, vertical);
    }
  });
  wall.addEventListener('pointerleave', () => { if (!pinned) setView(0, 0); });

  function pinCorner(value) {
    pinned = value;
    wall.setAttribute('aria-pressed', String(value));
    setView(value ? 1 : 0, value ? 1 : 0);
  }
  wall.addEventListener('click', () => pinCorner(!pinned));
  wall.addEventListener('blur', () => pinCorner(false));
  wall.addEventListener('keydown', event => {
    if (event.key === 'Escape' && pinned) {
      event.stopPropagation();
      pinCorner(false);
    }
  });
  new ResizeObserver(() => setView(x, y)).observe(wall);
  reducedMotion.addEventListener('change', () => pinCorner(false));
}

mountShowcaseWalls();
mountChanjingSteps();
mountChanjingResult();
