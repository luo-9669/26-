function createRadioDoor({ pages, intro, shelf, reduced, lines, storyInterval, canAdvance, onArrive }) {
  const video = document.getElementById('radio-door');
  const passage = document.getElementById('radio-passage');
  const returnClip = document.getElementById('radio-return');
  const returnShot = returnClip.parentElement;
  const returnDesk = document.getElementById('radio-return-desk');
  const cover = intro.querySelector('.story-viewport');
  const wordmark = cover.querySelector('.radio-wordmark');
  const matte = wordmark.querySelector('.radio-wordmark-matte');
  const { width: matteWidth, height: matteHeight } = matte.viewBox.baseVal;
  const matteColumns = Number(matte.dataset.columns);
  const shotWidth = 960, shotHeight = 540;
  const stage = document.getElementById('stage');
  const camera = document.getElementById('camera');
  const roomArt = document.querySelector('.radio-player');
  const secondaryNav = document.querySelectorAll('#site-header .theme-picker, #site-header .resume-anchor');
  const enabled = () => document.documentElement.dataset.theme === 'radio';
  const travel = () => Math.max(1, intro.offsetHeight - pages.clientHeight);
  const doorFrameRate = 24;
  const doorFrameCount = 76;
  const grippedFrame = 51;
  const flightFrameTime = 1 / 60;
  const shoulderStartFrame = 178;
  const shoulderEndFrame = 202;
  // The opening ends on the first frame of the passage. Seek inside that final frame.
  const holdTime = () => (Number.isFinite(video.duration) ? video.duration : doorFrameCount / doorFrameRate) - 1 / (2 * doorFrameRate);
  let frame = 0, lastTick = 0, cursor = 0, target = null, wantedTime = 0;
  let manual = false, armed = true, exit = null, waiting = false;
  let guardUntil = 0, guardDirection = 0, resumeTimer = 0, touching = false;
  let returnFlight = null;
  const startGraceMs = 850;
  const stallGraceMs = 1800;
  const newFlight = () => ({ idle: 0, mediaTime: 0, started: false });
  const clampUnit = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  const easeBetween = (time, start, end) => smooth(clampUnit((time - start) / (end - start)));

  let displayedFrame = 0;
  function showDoorFrame(index) {
    const nextFrame = Math.max(0, Math.min(doorFrameCount - 1, index));
    if (nextFrame === displayedFrame) return;
    const x = nextFrame % matteColumns * matteWidth;
    const y = Math.floor(nextFrame / matteColumns) * matteHeight;
    matte.setAttribute('viewBox', `${x} ${y} ${matteWidth} ${matteHeight}`);
    displayedFrame = nextFrame;
  }
  function syncDoorPoster() {
    if (video.hasAttribute('data-ready')) return;
    if (intro.matches('[data-awaiting-scroll], [data-exiting]')) showDoorFrame(doorFrameCount - 1);
    else showDoorFrame(intro.hasAttribute('data-door-gripped') ? grippedFrame : 0);
  }
  function fitWordmarkMatte() {
    if (!enabled()) return;
    // Matte coordinates come from the 960 × 540 frames of the centered cover shot.
    const shot = cover.getBoundingClientRect();
    const title = wordmark.getBoundingClientRect();
    if (!title.width || !shot.height) return;
    const scale = Math.max(shot.width / shotWidth, shot.height / shotHeight);
    const units = wordmark.viewBox.baseVal.width / title.width;
    const x = (shot.x - title.x + (shot.width - shotWidth * scale) / 2) * units;
    const y = (shot.y - title.y + (shot.height - shotHeight * scale) / 2) * units;
    matte.parentElement.setAttribute('transform', `matrix(${scale * units} 0 0 ${scale * units} ${x} ${y})`);
  }
  const matteResize = new ResizeObserver(fitWordmarkMatte);
  matteResize.observe(cover);
  matteResize.observe(wordmark);

  const hasVideoFrameCallback = typeof video.requestVideoFrameCallback === 'function';
  if (hasVideoFrameCallback) {
    function followDoorFrame(_, { mediaTime }) {
      showDoorFrame(Math.round(mediaTime * doorFrameRate));
      video.requestVideoFrameCallback(followDoorFrame);
    }
    video.requestVideoFrameCallback(followDoorFrame);
  }

  function setControlsLocked(locked) {
    shelf.inert = locked;
    stage.inert = locked;
    for (const control of secondaryNav) control.inert = locked;
  }
  function guardWheel(direction) {
    guardDirection = direction;
    guardUntil = performance.now() + 300;
  }
  function prepareFlightClip(clip) {
    if (clip.hasAttribute('src')) return;
    clip.preload = 'auto';
    clip.src = clip.dataset.src;
  }
  function clearReturn() {
    if (!returnFlight) return;
    returnFlight = null;
    returnClip.pause();
    clearReturnDesk();
    returnClip.style.removeProperty('--return-pan');
    returnShot.style.removeProperty('opacity');
    delete document.body.dataset.radioReturn;
    setControlsLocked(false);
  }
  function returnHome(done) {
    if (!enabled() || reduced.matches || exit || returnFlight) return false;
    reset();
    armed = false;
    wantedTime = 0;
    if (!video.dataset.loading) loadClip();
    seek();
    prepareFlightClip(returnClip);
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
    syncDoorPoster();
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
      video.currentTime = Math.min(holdTime(), wantedTime);
    }
  }
  video.addEventListener('loadeddata', () => {
    showDoorFrame(Math.floor(video.currentTime * doorFrameRate));
    video.setAttribute('data-ready', '');
    seek();
  });
  video.addEventListener('seeked', () => {
    if (!hasVideoFrameCallback) showDoorFrame(Math.floor(video.currentTime * doorFrameRate));
    seek();
  });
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
    passage.style.removeProperty('--entry-pan');
    passage.style.removeProperty('--entry-mask-position');
    passage.style.removeProperty('--entry-foreground-opacity');
  }
  passage.addEventListener('playing', () => {
    if (exit) intro.setAttribute('data-passage', '');
  });
  function measureReturnDesk() {
    clearRoomPosition();
    returnShot.style.removeProperty('--return-desk-position');
    const shot = returnDesk.getBoundingClientRect();
    const live = roomArt.getBoundingClientRect();
    return { shot, live };
  }
  function clearRoomPosition() {
    camera.style.removeProperty('translate');
    camera.style.removeProperty('scale');
  }
  function clearReturnDesk() {
    returnShot.removeAttribute('data-desk');
    returnShot.style.removeProperty('--return-desk-position');
    returnDesk.style.removeProperty('opacity');
    returnClip.style.removeProperty('opacity');
    returnClip.style.removeProperty('--return-crt-opacity');
    clearRoomPosition();
  }
  function paintReturnDesk(time, chairFade) {
    const { shot, live } = returnFlight.alignment ??= measureReturnDesk();
    // The live room and the moving hand share the same coordinates. Push in only after shutdown.
    const roomScale = 1 + .035 * easeBetween(time, 34 * flightFrameTime, .81);
    const x = (live.x + live.width / 2) * (1 - roomScale);
    const y = (live.y + live.height / 2) * (1 - roomScale);
    const clipScale = live.width * roomScale / shot.width;
    camera.style.translate = `${x}px ${y}px`;
    camera.style.scale = roomScale;
    returnShot.style.setProperty('--return-desk-position',
      `translate(${live.x * roomScale + x - shot.x}px, ${live.y * roomScale + y - shot.y}px) scale(${clipScale})`);
    // Place the unlit frame underneath the motion before the side angle takes over.
    returnDesk.style.opacity = String(easeBetween(time, .61, .64));

    if (time < 39 * flightFrameTime) {
      returnShot.dataset.desk = 'motion';
      returnClip.style.opacity = String(easeBetween(time, .15, .22));
      returnClip.style.setProperty('--return-crt-opacity', String(easeBetween(time, .429, .455)));
    } else {
      // Hold the last dark desk frame as the separately framed chair shot fades in.
      returnShot.dataset.desk = 'hold';
      returnClip.style.opacity = String(chairFade);
    }
  }
  function paintEntry(time) {
    // Keep the switch, then the hand on the chair back, in the portrait crop.
    let pan = 0;
    if (time < 2.46) {
      const approachSwitch = easeBetween(time, .60, 1);
      const leaveSwitch = easeBetween(time, 1.52, 1.75);
      const switchPan = 9.4 + 3.4 * easeBetween(time, .95, 1.52);
      const approachChair = easeBetween(time, 1.62, 1.88);
      const centerOnDesk = easeBetween(time, 2.03, 2.46);
      pan = switchPan * approachSwitch * (1 - leaveSwitch) - 10 * approachChair * (1 - centerOnDesk);
    } else {
      // Keep the old monitor behind the shoulder on narrow screens until the reveal.
      pan = 7 * easeBetween(time, 2.59, 2.92) * (1 - easeBetween(time, 2.98, 3.23));
    }
    if (pan) {
      passage.style.setProperty('--entry-pan', `${pan}%`);
    } else if (passage.style.getPropertyValue('--entry-pan')) {
      passage.style.removeProperty('--entry-pan');
    }
    const sourceFrame = Math.round(time / flightFrameTime);
    if (sourceFrame < shoulderStartFrame) return;

    // The last shot uses a 5 × 5 atlas of the character's silhouette.
    // Reveal the live room behind the shoulder and retain the original camera motion.
    const tile = Math.min(sourceFrame, shoulderEndFrame) - shoulderStartFrame;
    const column = tile % 5;
    const row = Math.floor(tile / 5);
    const foreground = 1 - easeBetween(time, 3.26, 3.41);
    passage.style.setProperty('--entry-mask-position', `${column * 25}% ${row * 25}%`);
    passage.style.setProperty('--entry-foreground-opacity', String(foreground));
    intro.setAttribute('data-passage-handoff', '');
  }
  const entryFrameCallback = typeof passage.requestVideoFrameCallback === 'function';
  if (entryFrameCallback) {
    function followPassageFrame(_, { mediaTime }) {
      if (exit) paintEntry(mediaTime);
      passage.requestVideoFrameCallback(followPassageFrame);
    }
    passage.requestVideoFrameCallback(followPassageFrame);
  }
  function paintReturn() {
    const time = returnClip.currentTime;
    const chairFade = easeBetween(time, .70, .91);
    if (chairFade < 1) paintReturnDesk(time, chairFade);
    else if (returnShot.hasAttribute('data-desk')) clearReturnDesk();
    // Retain the subject and the door handle when the 16:9 shots fill a portrait screen.
    const chairStart = .66;
    const pullStart = 148 * flightFrameTime;
    const hallStart = 201 * flightFrameTime;
    let focus = .5;
    if (time >= hallStart) {
      focus += .053 * easeBetween(time, 3.44, 3.71) - .053 * easeBetween(time, 3.91, 4.83);
    } else if (time >= pullStart) {
      focus = .54 - .235 * easeBetween(time, 2.54, 3) + .31 * easeBetween(time, 3.16, hallStart);
    } else if (time >= chairStart) {
      focus = .5 - .20 * easeBetween(time, chairStart, .92)
        + .145 * easeBetween(time, .92, 1.21) + .337 * easeBetween(time, 1.43, pullStart);
    }
    returnClip.style.setProperty('--return-pan', `${(0.5 - focus) * 100}%`);
    const remaining = returnClip.duration - time;
    const handoffTime = .52;
    if (remaining <= handoffTime) {
      stageHome();
      document.body.dataset.radioReturn = 'settling';
      const progress = clampUnit((handoffTime - remaining) / (handoffTime - flightFrameTime));
      returnShot.style.opacity = String(1 - smooth(progress));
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
    else if (!entryFrameCallback) paintEntry(passage.currentTime);
  }
  window.addEventListener('resize', () => {
    if (returnFlight) returnFlight.alignment = null;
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
    syncDoorPoster();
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
        cursor = Math.min(target, cursor + dt * limit / (lines.length * 350));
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
    if (!reduced.matches) {
      if (atRoom) prepareFlightClip(returnClip);
      else {
        if (!video.dataset.loading) loadClip();
        prepareFlightClip(passage);
      }
    }
    if (exit || (returnFlight && !returnFlight.homeReady)) return;
    syncReveal(lines.find(item => !item.hidden), playbackSpeed(performance.now()));
    intro.toggleAttribute('data-last-line', line === lines.length - 1 && !lines[line].hidden);
    intro.toggleAttribute('data-door-gripped', line >= 2);
    syncDoorPoster();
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
      // Leave the door ajar while the current wheel gesture coasts.
      forward(fresh);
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
