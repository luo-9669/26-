function createRadioDoor({ pages, intro, shelf, reduced, lines, storyInterval, canAdvance, onArrive }) {
  const video = document.getElementById('radio-door');
  const passage = document.getElementById('radio-passage');
  const returnClip = document.getElementById('radio-return');
  const returnShot = returnClip.parentElement;
  const cover = intro.querySelector('.story-viewport');
  const stage = document.getElementById('stage');
  const camera = document.getElementById('camera');
  const glass = document.getElementById('glass');
  const header = document.getElementById('site-header');
  const enabled = () => document.documentElement.dataset.theme === 'radio';
  const travel = () => Math.max(1, intro.offsetHeight - pages.clientHeight);
  const clipEnd = () => Number.isFinite(video.duration) ? video.duration - 1 / 24 : 6.25;
  // Frame 112 is the half-open pose in the reference.
  const holdTime = () => Math.min(112.5 / 24, clipEnd());
  let frame = 0, lastTick = 0, cursor = 0, target = null, wantedTime = 0;
  let manual = false, armed = true, exit = null, waiting = false;
  let guardUntil = 0, guardDirection = 0, resumeTimer = 0, touching = false;
  let returnFlight = null;
  const startGraceMs = 850;
  const stallGraceMs = 1800;
  const newFlight = () => ({ idle: 0, mediaTime: 0, started: false });
  const clampUnit = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);

  function setControlsLocked(locked) {
    shelf.inert = stage.inert = header.inert = locked;
  }
  function guardWheel(direction) {
    guardDirection = direction;
    guardUntil = performance.now() + 300;
  }
  function prepareReturn() {
    if (!returnClip.hasAttribute('src')) {
      returnClip.preload = 'auto';
      returnClip.src = returnClip.dataset.src;
    }
  }
  function clearReturn() {
    if (!returnFlight) return;
    returnFlight = null;
    returnClip.pause();
    returnClip.style.removeProperty('transform');
    returnClip.style.removeProperty('--return-edge');
    returnClip.style.removeProperty('--return-door-pan');
    returnShot.style.removeProperty('opacity');
    delete document.body.dataset.radioReturn;
    setControlsLocked(false);
  }
  function returnHome(done) {
    if (returnFlight) return true;
    if (!enabled() || reduced.matches || exit) return false;
    reset();
    armed = false;
    wantedTime = 0;
    if (!video.dataset.loading) loadClip();
    seek();
    prepareReturn();
    returnFlight = { ...newFlight(), done };
    document.body.dataset.radioReturn = 'loading';
    setControlsLocked(true);
    returnClip.currentTime = 0;
    lastTick = performance.now();
    wake();
    return true;
  }
  function stageHome() {
    if (returnFlight.homeReady) return;
    returnFlight.homeReady = true;
    pages.scrollTop = 0;
    wantedTime = 0;
    seek();
  }
  function finishReturn() {
    if (!returnFlight) return;
    const { done } = returnFlight;
    stageHome();
    clearReturn();
    positionChanged();
    guardWheel(-1);
    done();
  }
  returnClip.addEventListener('playing', () => {
    if (returnFlight && !returnFlight.homeReady) document.body.dataset.radioReturn = 'playing';
  });
  function setWaiting(value) {
    waiting = value;
    intro.toggleAttribute('data-awaiting-scroll', value);
  }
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
    if (enabled() && !frame && !document.hidden && (exit || returnFlight || (armed && !waiting && (target !== null || (!manual && canAdvance()))))) {
      frame = requestAnimationFrame(tick);
    }
  }
  function arrive() {
    video.pause();
    exit = null;
    armed = false;
    guardWheel(1);
    pages.scrollTop = shelf.offsetTop;
    intro.removeAttribute('data-exiting');
    setControlsLocked(false);
    clearPassage();
    onArrive();
  }
  function clearPassage() {
    passage.pause();
    if (passage.currentTime) passage.currentTime = 0;
    intro.removeAttribute('data-passage');
    intro.removeAttribute('data-passage-handoff');
    cover.style.removeProperty('opacity');
    camera.style.removeProperty('translate');
    camera.style.removeProperty('scale');
    passage.style.removeProperty('transform');
    passage.style.removeProperty('--entry-switch-pan');
  }
  passage.addEventListener('playing', () => {
    if (exit) intro.setAttribute('data-passage', '');
  });
  function measureHandoff(clip) {
    camera.style.removeProperty('translate');
    camera.style.removeProperty('scale');
    clip.style.removeProperty('transform');
    const shot = clip.getBoundingClientRect();
    const screen = glass.getBoundingClientRect();
    return {
      shot,
      // The two clips share the same front-on shot of the CRT.
      clipX: shot.x + shot.width * .5005,
      clipY: shot.y + shot.height * .5605,
      roomX: screen.x + screen.width / 2,
      roomY: screen.y + screen.height / 2,
      initialScale: shot.width * .2252 / screen.width,
    };
  }
  function placeShot(clip, { shot, clipX, clipY }, x, y, scale) {
    clip.style.transform = `translate(${x - shot.x - (clipX - shot.x) * scale}px, ${y - shot.y - (clipY - shot.y) * scale}px) scale(${scale})`;
  }
  function blendIntoRoom(progress) {
    const alignment = exit.alignment ??= measureHandoff(passage);
    const { clipX, clipY, roomX, roomY, initialScale } = alignment;
    intro.setAttribute('data-passage-handoff', '');
    const eased = smooth(progress);
    const x = clipX + (roomX - clipX) * eased;
    const y = clipY + (roomY - clipY) * eased;
    const roomScale = initialScale + (1 - initialScale) * eased;
    const clipScale = roomScale / initialScale;

    // Let the film and room travel together so the CRT stays registered during the dissolve.
    camera.style.translate = `${x - roomX * roomScale}px ${y - roomY * roomScale}px`;
    camera.style.scale = roomScale;
    placeShot(passage, alignment, x, y, clipScale);
    const blend = clampUnit((progress - .18) / .68);
    cover.style.opacity = String(1 - smooth(blend));
  }
  function paintEntry() {
    const time = passage.currentTime;
    // Follow the hand toward the left jamb during the wall-switch action on narrow screens.
    if (time < 4.35) {
      const approach = smooth(clampUnit((time - 1.7) / .86));
      const recenter = smooth(clampUnit((time - 3.55) / .8));
      passage.style.setProperty('--entry-switch-pan', `${11 * approach * (1 - recenter)}%`);
    } else if (passage.style.getPropertyValue('--entry-switch-pan')) {
      passage.style.removeProperty('--entry-switch-pan');
    }
    const remaining = passage.duration - time;
    const handoffTime = .63;
    if (remaining <= handoffTime) {
      blendIntoRoom(clampUnit((handoffTime - remaining) / (handoffTime - .045)));
    }
    if (remaining <= .045) arrive();
  }
  function paintReturn() {
    const time = returnClip.currentTime;
    const openingTime = .43;
    if (time < openingTime) {
      const alignment = returnFlight.alignment ??= measureHandoff(returnClip);
      const { clipX, clipY, roomX, roomY, initialScale } = alignment;
      const progress = smooth(time / openingTime);
      const scale = progress + (1 - progress) / initialScale;
      placeShot(returnClip, alignment, roomX + (clipX - roomX) * progress,
        roomY + (clipY - roomY) * progress, scale);
      returnClip.style.setProperty('--return-edge', `${Math.max(0, 1 - scale) * 19}%`);
    } else if (returnClip.style.transform) {
      returnClip.style.removeProperty('transform');
      returnClip.style.removeProperty('--return-edge');
    }
    // Keep the interior lever and the hand in frame until the cut to the hallway.
    const gripStart = 138 / 24;
    const gripEnd = 228 / 24;
    if (time >= gripStart && time < gripEnd) {
      const swing = smooth(clampUnit((time - (gripEnd - .9)) / .9));
      returnClip.style.setProperty('--return-door-pan', `${-8 + 3 * swing}%`);
    } else if (returnClip.style.getPropertyValue('--return-door-pan')) {
      returnClip.style.removeProperty('--return-door-pan');
    }
    const remaining = returnClip.duration - time;
    const handoffTime = .65;
    if (remaining <= handoffTime) {
      stageHome();
      document.body.dataset.radioReturn = 'settling';
      returnShot.style.opacity = String(1 - smooth(clampUnit((handoffTime - remaining) / .52)));
    }
  }
  function tickFlight(elapsed) {
    const flight = returnFlight ?? exit;
    const clip = returnFlight ? returnClip : passage;
    const finish = returnFlight ? finishReturn : arrive;
    if (clip.currentTime === flight.mediaTime) flight.idle += elapsed;
    else {
      flight.mediaTime = clip.currentTime;
      flight.idle = 0;
    }
    const grace = flight.mediaTime > 0 ? stallGraceMs : startGraceMs;
    if (clip.error || clip.ended || reduced.matches || flight.idle >= grace) {
      finish();
      return;
    }
    if (!flight.started && clip.readyState < 3) return;
    if (clip.paused) {
      flight.started = true;
      clip.play().catch(error => {
        if ((returnFlight ?? exit) === flight && error.name !== 'AbortError') finish();
      });
    }
    if (returnFlight) paintReturn();
    else paintEntry();
  }
  window.addEventListener('resize', () => {
    const flight = returnFlight ?? exit;
    if (flight) flight.alignment = null;
  });
  function pauseFlight() {
    if ((exit || returnFlight) && (document.hidden || document.querySelector('#resume-dialog').open)) {
      lastTick = 0;
      video.pause();
      passage.pause();
      returnClip.pause();
    }
  }
  document.addEventListener('visibilitychange', pauseFlight);
  function beginExit() {
    if (!waiting || !armed || exit) return;
    setWaiting(false);
    target = null;
    exit = newFlight();
    intro.setAttribute('data-exiting', '');
    setControlsLocked(true);
    // Stage the live room behind the shot before the camera moves.
    pages.scrollTop = shelf.offsetTop;
    if (reduced.matches) { arrive(); return; }
    video.pause();
    lastTick = performance.now();
    wake();
  }
  function tick(now) {
    frame = 0;
    const elapsed = lastTick ? Math.max(0, now - lastTick) : 0;
    const dt = Math.min(60, elapsed);
    lastTick = now;
    if (!enabled() || document.hidden) return;
    if (exit || returnFlight) {
      if (document.querySelector('#resume-dialog').open) { pauseFlight(); return; }
      tickFlight(elapsed);
    } else {
      const limit = travel();
      if (!armed || (!canAdvance() && target === null)) return;
      const speed = playbackSpeed(now);
      syncReveal(visibleLine, speed);
      // Let the closed-door pose settle after the return dissolve before autoplay advances it.
      const holdingFirstFrame = guardDirection === -1 && now < guardUntil && now >= boostUntil;
      if (target !== null) {
        cursor = Math.min(target, cursor + dt * limit / (lines.length * 480));
        if (cursor >= target) target = null;
      } else if (manual) {
        return;
      } else if (!holdingFirstFrame) {
        cursor += dt * speed * limit / (lines.length * storyInterval);
      }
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
    const atRoom = pages.scrollTop >= shelf.offsetTop - 1;
    if (!atRoom && !video.dataset.loading && !reduced.matches) loadClip();
    if (!atRoom && !passage.hasAttribute('src') && !reduced.matches) {
      passage.preload = 'auto';
      passage.src = passage.dataset.src;
    }
    if (!reduced.matches && atRoom) prepareReturn();
    if (exit || (returnFlight && !returnFlight.homeReady)) return;
    syncReveal(lines[line], playbackSpeed(performance.now()));
    intro.toggleAttribute('data-last-line', line === lines.length - 1);
    intro.toggleAttribute('data-door-gripped', line >= 2);
    if (returnFlight) return;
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
    if (exit && event.key === 'Escape') {
      event.preventDefault();
      arrive();
      return;
    }
    if (event.key === ' ' && event.target.closest('button,a')) return;
    if (['ArrowDown','PageDown','End',' '].includes(event.key) && !event.shiftKey) {
      event.preventDefault();
      forward(!event.repeat);
    } else if (['ArrowUp','PageUp','Home'].includes(event.key)) takeControl();
  });
  function consumeWheel(distance, now) {
    if (!enabled()) return false;
    const fresh = now - lastWheel > 180;
    lastWheel = now;
    if (returnFlight) return true;
    if (exit || (Math.sign(distance) === guardDirection && now < guardUntil)) {
      guardUntil = now + 220;
      return true;
    }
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
    if (exit) setControlsLocked(false);
    intro.removeAttribute('data-exiting'); exit = null; manual = false; target = null;
    video.pause();
    boostUntil = -Infinity;
    syncReveal(visibleLine, 1);
    lastWheel = -Infinity; guardUntil = guardDirection = 0; positionChanged();
  }
  return { enabled, render, wake, next, reset, returnHome, positionChanged, consumeWheel };
}
