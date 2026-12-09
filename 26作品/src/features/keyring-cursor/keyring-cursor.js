function createStoryKeyring(story) {
  const cursor = story.querySelector('#radio-cursor');
  const images = [...cursor.children];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(any-pointer: fine)');
  let active = true;
  let index = 0;
  let storyLine = 0;
  let distance = 0;
  let lastPoint;
  let frame = 0;
  let lastTick = 0;
  let angle = 0;
  let velocity = 0;

  function stopSwing() {
    cancelAnimationFrame(frame);
    frame = 0;
    angle = velocity = 0;
    cursor.style.removeProperty('--keyring-angle');
  }

  function swing(now) {
    const elapsed = Math.max(0, Math.min((now - lastTick) / 1000, .05));
    lastTick = now;
    // Small integration steps keep the swing consistent on different displays.
    const steps = Math.max(1, Math.ceil(elapsed * 120));
    const dt = elapsed / steps;
    for (let step = 0; step < steps; step++) {
      velocity -= (225 * angle + 13 * velocity) * dt;
      angle += velocity * dt;
    }
    if (Math.abs(angle) < .035 && Math.abs(velocity) < .4) {
      stopSwing();
      return;
    }
    cursor.style.setProperty('--keyring-angle', (6 * Math.tanh(angle / 6)).toFixed(2) + 'deg');
    frame = requestAnimationFrame(swing);
  }

  function nudge(dx, dy) {
    const push = dx + .18 * dy;
    if (reduced.matches || !push) return;
    velocity = Math.max(-150, Math.min(150, velocity + 1.6 * push));
    if (!frame) {
      lastTick = performance.now();
      frame = requestAnimationFrame(swing);
    }
  }

  function syncArtwork() {
    if (!lastPoint) return;
    const ready = images[index].complete && images[index].naturalWidth > 0;
    cursor.hidden = !ready;
    story.toggleAttribute('data-keyring-tracking', ready);
  }
  cursor.addEventListener('load', syncArtwork, true);
  cursor.addEventListener('error', syncArtwork, true);

  function showImage(next) {
    if (next === index) return;
    images[index].hidden = true;
    images[next].hidden = false;
    index = next;
    syncArtwork();
  }

  function advance(pixels) {
    distance += pixels;
    if (distance >= 90) {
      distance %= 90;
      showImage((index + 1) % images.length);
    }
  }

  function rest(parked) {
    lastPoint = null;
    distance = 0;
    stopSwing();
    story.removeAttribute('data-keyring-tracking');
    cursor.hidden = !active || !parked;
    if (!cursor.hidden) showImage(storyLine);
  }

  function place(x, y) {
    lastPoint = { x, y };
    const bounds = story.getBoundingClientRect();
    cursor.style.setProperty('--cursor-x', (x - bounds.left) + 'px');
    cursor.style.setProperty('--cursor-y', (y - bounds.top) + 'px');
    syncArtwork();
  }

  function track(event) {
    if (!active || event.pointerType !== 'mouse' || !finePointer.matches) {
      rest(true);
      return;
    }
    if (lastPoint) {
      const dx = event.clientX - lastPoint.x;
      const dy = event.clientY - lastPoint.y;
      advance(Math.hypot(dx, dy));
      nudge(dx, dy);
    }
    place(event.clientX, event.clientY);
  }

  story.addEventListener('pointerenter', track);
  story.addEventListener('pointermove', track);
  story.addEventListener('pointerleave', event => rest(!event.relatedTarget));
  story.addEventListener('pointercancel', () => rest(true));
  story.addEventListener('wheel', event => {
    if (!active || event.ctrlKey || !finePointer.matches) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      advance(Math.hypot(event.deltaX, event.deltaY) * unit);
    } else if (index !== storyLine) {
      distance = 0;
      showImage(storyLine);
    }
    place(event.clientX, event.clientY);
  }, { passive: true });

  let touchY;
  story.addEventListener('touchstart', event => { touchY = event.touches[0].clientY; }, { passive: true });
  story.addEventListener('touchmove', event => {
    const y = event.touches[0].clientY;
    if (touchY != null) advance(Math.abs(y - touchY));
    touchY = y;
  }, { passive: true });

  window.addEventListener('blur', () => rest(true));
  window.addEventListener('pagehide', () => rest(true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) rest(true); });
  document.addEventListener('keydown', event => { if (event.key === 'Tab') rest(true); });
  reduced.addEventListener('change', () => { if (reduced.matches) stopSwing(); });
  finePointer.addEventListener('change', () => rest(true));

  return function syncStory(line, enabled) {
    const next = Math.max(0, line) % images.length;
    if (active !== enabled) {
      active = enabled;
      rest(enabled);
    }
    if (storyLine !== next) {
      storyLine = next;
      distance = 0;
      showImage(next);
    }
  };
}
