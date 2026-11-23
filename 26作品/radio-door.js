// Reserve the end of the shot for the camera to move through the doorway.
function createRadioDoor({ pages, intro, shelf, reduced, lines, storyInterval, canAdvance, onArrive }) {
  const video = document.getElementById('radio-door');
  const passage = document.getElementById('radio-passage');
  const returnClip = document.getElementById('radio-return');
  const cover = intro.querySelector('.story-viewport');
  const enabled = () => document.documentElement.dataset.theme === 'radio';
  const travel = () => Math.max(1, intro.offsetHeight - pages.clientHeight);
  const clipEnd = () => Number.isFinite(video.duration) ? video.duration - 1 / 24 : 6.25;
  // Frame 112 is the half-open pose in the reference.
  const holdTime = () => Math.min(112.5 / 24, clipEnd());
  let frame = 0, lastTick = 0, cursor = 0, target = null, wantedTime = 0;
  let manual = false, armed = true, exit = null, waiting = false;
  let guardUntil = 0, resumeTimer = 0, touching = false;

  const prints = intro.querySelector('.radio-wall-prints');
  // Camera track measured at the foot of the jamb: source frame, zoom, vertical pan (%).
  // The 193-frame opening is followed by the 39-frame passage.
  const wallTrack = [[112, 1, 0], [144, 1, 2], [160, 1.02, 6], [168, 1.05, 9],
    [176, 1.1, 14], [184, 1.17, 21], [192, 1.26, 34], [193, 1.26, 34],
    [197, 1.4, 48], [201, 1.59, 60], [205, 1.85, 72], [209, 2.16, 85],
    [213, 2.55, 99], [217, 3.05, 116], [223, 4.2, 147]];
  function placePrints(sourceFrame) {
    const last = wallTrack.length - 1;
    const frame = Math.max(wallTrack[0][0], Math.min(wallTrack[last][0], sourceFrame));
    const end = wallTrack.findIndex(point => point[0] >= frame);
    const [f0, z0, y0] = wallTrack[Math.max(0, end - 1)];
    const [f1, z1, y1] = wallTrack[end];
    const t = (frame - f0) / (f1 - f0 || 1);
    prints.style.setProperty('--wall-zoom', z0 + (z1 - z0) * t);
    prints.style.setProperty('--wall-pan', `${y0 + (y1 - y0) * t}%`);
  }
  function trackReturn() {
    if (!returnFlight) return;
    const frame = Math.floor(returnClip.currentTime * 30);
    // The return edit samples the passage every four frames, then the opening every seven.
    placePrints(frame < 10 ? 230 - 4 * frame : 189 - (frame - 10) * 6.89);
    returnFlight.animation = requestAnimationFrame(trackReturn);
  }
  let returnFlight = null;
  function prepareReturn() {
    if (!returnClip.hasAttribute('src')) {
      returnClip.preload = 'auto';
      returnClip.src = returnClip.dataset.src;
    }
  }
  function clearReturn() {
    if (!returnFlight) return;
    clearTimeout(returnFlight.timeout);
    cancelAnimationFrame(returnFlight.animation);
    cover.insertBefore(prints, cover.querySelector('.story-scene'));
    placePrints(0);
    returnFlight = null;
    returnClip.pause();
    delete document.body.dataset.radioReturn;
    shelf.inert = false;
  }
  function returnHome(done) {
    if (returnFlight) return true;
    if (!enabled() || reduced.matches || exit) return false;
    reset();
    armed = false;
    wantedTime = 0;
    seek();
    prepareReturn();
    const flight = { done };
    returnFlight = flight;
    document.body.dataset.radioReturn = 'loading';
    shelf.inert = true;
    returnClip.currentTime = 0;
    returnClip.after(prints);
    trackReturn();
    flight.timeout = setTimeout(finishReturn, 3500);
    returnClip.play().catch(() => { if (flight === returnFlight) finishReturn(); });
    return true;
  }
  function finishReturn() {
    if (!returnFlight) return;
    const { done } = returnFlight;
    clearReturn();
    pages.scrollTop = 0;
    positionChanged();
    done();
  }
  returnClip.addEventListener('playing', () => {
    if (returnFlight) document.body.dataset.radioReturn = 'playing';
  });
  returnClip.addEventListener('ended', finishReturn);
  returnClip.addEventListener('error', finishReturn);
  function setWaiting(value) {
    waiting = value;
    intro.toggleAttribute('data-awaiting-scroll', value);
  }
  const exitDurationMs = 1000;
  const openingDurationMs = 700;
  const wheelBoostMs = 650;
  let boostUntil = -Infinity;
  let wheelSpeed = 1, revealSpeed = 1, visibleLine = null;
  const playbackSpeed = now => now < boostUntil ? wheelSpeed : 1;
  function syncReveal(line, speed) {
    if (visibleLine === line && revealSpeed === speed) return;
    visibleLine = line;
    revealSpeed = speed;
    for (const animation of line?.getAnimations({ subtree: true }) ?? []) {
      if (animation.animationName === 'story-reveal') animation.updatePlaybackRate(speed);
    }
  }
  let lastWheel = -Infinity;
  function seek() {
    if (exit) return;
    if (!video.seeking && Number.isFinite(video.duration) && Math.abs(video.currentTime - wantedTime) >= (waiting ? .001 : 1 / 36)) {
      video.currentTime = Math.min(video.duration - 1 / 24, wantedTime);
    }
  }
  video.addEventListener('loadeddata', () => { video.toggleAttribute('data-ready', true); seek(); });
  video.addEventListener('seeked', seek);
  function wake() {
    if (enabled() && !frame && !document.hidden && (exit || (armed && !waiting && (target !== null || (!manual && canAdvance()))))) {
      frame = requestAnimationFrame(tick);
    }
  }
  function arrive() {
    video.pause();
    exit = null;
    armed = false;
    guardUntil = performance.now() + 300;
    pages.scrollTop = shelf.offsetTop;
    intro.removeAttribute('data-exiting');
    clearPassage();
    onArrive();
  }
  function clearPassage() {
    passage.pause();
    if (passage.readyState) passage.currentTime = 0;
    intro.removeAttribute('data-passage');
    cover.style.removeProperty('opacity');
    placePrints(0);
  }
  function startPassage() {
    if (!passage.readyState || passage.error) { arrive(); return; }
    video.pause();
    const remainingMs = Math.max(1, exitDurationMs - exit.elapsed);
    if (Number.isFinite(passage.duration)) passage.playbackRate = Math.min(16, passage.duration * 1000 / remainingMs);
    exit.flying = true;
    placePrints(193);
    intro.setAttribute('data-passage', '');
    playPassage();
  }
  function playPassage() {
    const flight = exit;
    passage.play().catch(error => {
      if (exit === flight && error.name !== 'AbortError') arrive();
    });
  }
  function fly() {
    placePrints(193 + passage.currentTime * 30);
    const progress = passage.currentTime / passage.duration || 0;
    // Reveal the responsive, interactive shelf as the camera clears the jamb.
    const blend = Math.min(1, Math.max(0, (progress - .78) / .22));
    cover.style.opacity = String(1 - blend * blend * (3 - 2 * blend));
    if (passage.ended || passage.error || reduced.matches) arrive();
    else if (passage.paused) playPassage();
  }
  function pauseFlight() {
    if (exit && (document.hidden || document.querySelector('#resume-dialog').open)) {
      lastTick = 0;
      video.pause();
      passage.pause();
    }
  }
  document.addEventListener('visibilitychange', pauseFlight);
  function beginExit() {
    if (!waiting || !armed || exit) return;
    setWaiting(false);
    target = null;
    exit = { elapsed: 0, flying: false };
    intro.setAttribute('data-exiting', '');
    // Stage the live shelf below the fixed cover before moving the camera.
    pages.scrollTop = shelf.offsetTop;
    if (reduced.matches) { arrive(); return; }
    if (Number.isFinite(video.duration)) video.playbackRate = Math.max(.25, Math.min(16, (video.duration - holdTime()) * 1000 / openingDurationMs));
    if (video.readyState >= 2 && Math.abs(video.currentTime - holdTime()) > 1 / 48) video.currentTime = holdTime();
    lastTick = performance.now();
    wake();
  }
  function tick(now) {
    frame = 0;
    const elapsed = lastTick ? Math.max(0, now - lastTick) : 0;
    const dt = Math.min(60, elapsed);
    lastTick = now;
    if (!enabled() || document.hidden) return;
    if (exit) {
      if (document.querySelector('#resume-dialog').open) { pauseFlight(); lastTick = 0; return; }
      exit.elapsed += elapsed;
      if (exit.elapsed >= exitDurationMs) { arrive(); return; }
      if (exit.flying) { fly(); wake(); return; }
      placePrints(video.currentTime * 24);
      if (video.ended || video.error || exit.elapsed >= openingDurationMs || !video.readyState) {
        startPassage();
      } else if (video.paused && !video.seeking && video.readyState >= 2) {
        const opening = exit;
        video.play().catch(error => {
          if (exit === opening && !opening.flying && error.name !== 'AbortError') startPassage();
        });
      }
    } else {
      const limit = travel();
      if (!armed || (!canAdvance() && target === null)) return;
      const speed = playbackSpeed(now);
      syncReveal(visibleLine, speed);
      if (target !== null) {
        cursor = Math.min(target, cursor + dt * limit / (lines.length * 480));
        if (cursor >= target) target = null;
      } else if (!manual) {
        cursor += dt * speed * limit / (lines.length * storyInterval);
      } else return;
      pages.scrollTop = Math.min(limit, cursor);
      if (cursor >= limit) {
        setWaiting(true);
        wantedTime = holdTime();
        seek();
      }
    }
    wake();
  }
  async function loadClip() {
    video.dataset.loading = 'true';
    video.preload = 'auto';
    const source = video.dataset.src;
    // A blob remains seekable even on static hosts without byte-range support.
    if (!source.startsWith('data:') && /^https?:$/.test(location.protocol)) {
      try {
        const response = await fetch(source);
        if (response.ok) {
          video.src = URL.createObjectURL(await response.blob());
          return;
        }
      } catch { /* Fall back to the media element's native loader. */ }
    }
    video.src = source;
  }
  function render(line) {
    if (!enabled()) return;
    if (!video.dataset.loading && !reduced.matches) loadClip();
    if (!passage.hasAttribute('src') && !reduced.matches) {
      passage.preload = 'auto';
      passage.src = passage.dataset.src;
    }
    if (!reduced.matches && pages.scrollTop >= shelf.offsetTop - 1) prepareReturn();
    if (exit || returnFlight) return;
    syncReveal(lines[line], playbackSpeed(performance.now()));
    intro.toggleAttribute('data-last-line', line === lines.length - 1);
    intro.toggleAttribute('data-door-gripped', line >= 2);
    const distance = pages.scrollTop, limit = travel();
    if (distance < limit - 2) {
      armed = true;
      setWaiting(false);
    }
    if (!armed) return;
    const fraction = Math.min(1, Math.max(0, distance / limit));
    // Give the reach a brisk start, then keep advancing through every line.
    // The same curve runs backwards when the reader scrolls up.
    const progress = .48 * fraction + .52 * (1 - (1 - fraction) ** 4);
    wantedTime = holdTime() * progress;
    if (!reduced.matches) seek();

  }
  function resumeAfterIdle() {
    clearTimeout(resumeTimer);
    if (!manual || touching) return;
    resumeTimer = setTimeout(() => {
      manual = false;
      cursor = pages.scrollTop;
      lastTick = 0;
      wake();
    }, 1200);
  }
  function takeControl() {
    if (!enabled() || exit) return;
    boostUntil = -Infinity;
    syncReveal(visibleLine, 1);
    manual = true; target = null; cursor = pages.scrollTop;
    resumeAfterIdle();
  }
  pages.addEventListener('scroll', () => { if (manual) resumeAfterIdle(); }, { passive: true });
  const inIntro = () => enabled() && armed && document.body.dataset.phase === 'shelf' && !document.querySelector('#resume-dialog').open;
  function forward(fresh) {
    if (waiting && fresh) beginExit();
    else if (reduced.matches && fresh) next(lines.findIndex(line => !line.hidden));
  }
  let startTouch = null;
  pages.addEventListener('touchstart', event => {
    touching = true;
    startTouch = inIntro() && event.touches.length === 1
      ? { y: event.touches[0].clientY, ready: waiting, used: false } : null;
  }, { passive: true });
  pages.addEventListener('touchmove', event => {
    if (!startTouch || event.touches.length !== 1) return;
    const dy = startTouch.y - event.touches[0].clientY;
    if (dy < 0 && !exit) { takeControl(); return; }
    if (event.cancelable) event.preventDefault();
    if (dy > 18 && !startTouch.used) {
      startTouch.used = true;
      if (startTouch.ready || !waiting) forward(true);
    }
  }, { passive: false });
  function finishTouch(event) {
    startTouch = null;
    touching = event.touches.length > 0;
    resumeAfterIdle();
  }
  pages.addEventListener('touchend', finishTouch, { passive: true });
  pages.addEventListener('touchcancel', finishTouch, { passive: true });
  window.addEventListener('keydown', event => {
    if (!inIntro() || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === ' ' && event.target.closest('button,a')) return;
    if (['ArrowDown','PageDown','End',' '].includes(event.key) && !event.shiftKey) {
      event.preventDefault();
      forward(!event.repeat);
    } else if (['ArrowUp','PageUp','Home'].includes(event.key)) takeControl();
  });
  function consumeWheel(distance, now) {
    if (!enabled()) return false;
    if (returnFlight) return true;
    const fresh = now - lastWheel > 180;
    lastWheel = now;
    if (distance > 0 && !reduced.matches && !exit && !waiting && inIntro()) {
      wheelSpeed = Math.min(4, (now < boostUntil ? wheelSpeed : 2.5) + distance / 100);
      syncReveal(visibleLine, wheelSpeed);
      target = null;
      boostUntil = now + wheelBoostMs;
      if (manual) {
        clearTimeout(resumeTimer);
        manual = false;
        cursor = pages.scrollTop;
        lastTick = 0;
        wake();
      }
    } else if (distance < 0) boostUntil = -Infinity;
    if (exit || (distance > 0 && now < guardUntil)) { guardUntil = now + 220; return true; }
    if (distance > 0 && inIntro()) {
      // Let the same wheel gesture carry across the final line into the doorway.
      forward(waiting || fresh);
      return true;
    }
    takeControl(); return false;
  }
  function next(line) {
    if (exit || waiting || (!reduced.matches && line >= lines.length - 1)) return;
    const limit = travel();
    const beat = target === null ? line : Math.round(target / limit * lines.length);
    const lastBeat = reduced.matches ? lines.length : lines.length - 1;
    target = Math.ceil(Math.min(beat + 1, lastBeat) * limit / lines.length);
    cursor = pages.scrollTop; lastTick = 0;
    if (reduced.matches) { pages.scrollTop = target; setWaiting(target >= limit); target = null; render(Math.min(beat + 1, lines.length - 1)); }
    wake();
  }
  function positionChanged() {
    cursor = pages.scrollTop;
    armed = cursor <= travel();
    setWaiting(armed && cursor >= travel());
  }
  function reset() {
    clearReturn();
    clearTimeout(resumeTimer); touching = false;
    cancelAnimationFrame(frame); frame = 0; lastTick = 0;
    clearPassage();
    intro.removeAttribute('data-exiting'); exit = null; manual = false; target = null;
    video.pause();
    boostUntil = -Infinity;
    syncReveal(visibleLine, 1);
    lastWheel = -Infinity; guardUntil = 0; positionChanged();
  }
  return { enabled, render, wake, next, reset, returnHome, positionChanged, consumeWheel };
}
