function createRadioDoor({ pages, intro, shelf, reduced, lines, canAdvance, onArrive }) {
  const video = document.getElementById('radio-door');
  const passage = document.getElementById('radio-passage');
  const returnClip = document.getElementById('radio-return');
  const returnShot = returnClip.parentElement;
  const cover = intro.querySelector('.story-viewport');
  const doorPoster = cover.querySelector('.radio-door-poster');
  const wordmark = cover.querySelector('.radio-wordmark');
  const matte = wordmark.querySelector('.radio-wordmark-matte');
  const { width: matteWidth, height: matteHeight } = matte.viewBox.baseVal;
  const matteColumns = Number(matte.dataset.columns);
  const shotWidth = 960;
  const stage = document.getElementById('stage');
  const resumeAnchor = document.querySelector('#site-header .resume-anchor');
  const travel = () => Math.max(1, intro.offsetHeight - pages.clientHeight);
  const doorFrameRate = 60;
  const doorFrameCount = 76;
  const grippedFrame = 51;
  // The initial scroll scrubs the door. The following five seconds play at native speed.
  const passageStart = 1.25, roomStart = 6.25, returnStart = 7;
  const deskRevealStart = (75 + 282) / doorFrameRate;
  const homeHoldStart = 725 / doorFrameRate;
  let frame = 0, lastTick = 0, cursor = 0, target = null, wantedTime = 0;
  let manual = false, armed = true, exit = null, waiting = false;
  let guardUntil = 0, guardDirection = 0, resumeTimer = 0, touching = false;
  let returnFlight = null;
  const startGraceMs = 4500;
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
    const shot = doorPoster.getBoundingClientRect();
    const title = wordmark.getBoundingClientRect();
    if (!title.width || !shot.width) return;
    const scale = shot.width / shotWidth;
    const units = wordmark.viewBox.baseVal.width / title.width;
    const x = (shot.x - title.x) * units;
    const y = (shot.y - title.y) * units;
    matte.parentElement.setAttribute('transform', `matrix(${scale * units} 0 0 ${scale * units} ${x} ${y})`);
  }
  const matteResize = new ResizeObserver(fitWordmarkMatte);
  matteResize.observe(cover);
  matteResize.observe(wordmark);

  const hasVideoFrameCallback = typeof video.requestVideoFrameCallback === 'function';
  if (hasVideoFrameCallback) {
    function followDoorFrame(_, { mediaTime }) {
      if (video.hasAttribute('data-ready')) showDoorFrame(Math.round(mediaTime * doorFrameRate));
      video.requestVideoFrameCallback(followDoorFrame);
    }
    video.requestVideoFrameCallback(followDoorFrame);
  }

  function setControlsLocked(locked) {
    shelf.inert = locked;
    stage.inert = locked;
    resumeAnchor.inert = locked;
  }
  function guardWheel(direction) {
    guardDirection = direction;
    guardUntil = performance.now() + 300;
  }
  let filmSource;
  async function loadFilm() {
    const source = video.dataset.src;
    if (location.protocol === 'file:' && !source.startsWith('data:')) return source;
    // Share one seekable copy, including in the standalone HTML and on hosts without range requests.
    try {
      const response = await fetch(source);
      if (response.ok) return URL.createObjectURL(await response.blob());
    } catch { /* The native loader can still open the source directly. */ }
    return source;
  }
  function prepareClip(clip) {
    if (clip.dataset.loading) return;
    clip.dataset.loading = 'true';
    clip.preload = 'auto';
    const start = clip === passage ? passageStart : clip === returnClip ? returnStart : 0;
    if (start) clip.addEventListener('loadedmetadata', () => { clip.currentTime = start; }, { once: true });
    (filmSource ??= loadFilm()).then(source => {
      clip.src = source;
      clip.playbackRate = clip.defaultPlaybackRate;
    });
  }
  function clearReturn() {
    if (!returnFlight) return;
    returnFlight = null;
    returnClip.pause();
    returnClip.style.removeProperty('opacity');
    returnShot.style.removeProperty('opacity');
    delete document.body.dataset.radioReturn;
    setControlsLocked(false);
  }
  function returnHome(done) {
    if (reduced.matches || exit || returnFlight) return false;
    reset();
    armed = false;
    wantedTime = 0;
    prepareClip(video);
    seek();
    prepareClip(returnClip);
    returnFlight = { ...newFlight(), done };
    document.body.dataset.radioReturn = 'loading';
    setControlsLocked(true);
    if (returnClip.readyState && returnClip.currentTime !== returnStart) returnClip.currentTime = returnStart;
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
    if (exit || video.seeking || !Number.isFinite(video.duration)) return;
    if (Math.abs(video.currentTime - wantedTime) >= (waiting ? .001 : 1 / 36)) {
      video.currentTime = Math.min(passageStart, wantedTime);
    } else if (video.readyState >= 2 && !video.hasAttribute('data-ready')) {
      // Keep the matching still visible until the opening clip has reached the requested pose.
      showDoorFrame(Math.round(video.currentTime * doorFrameRate));
      video.setAttribute('data-ready', '');
    }
  }
  video.addEventListener('loadeddata', seek);
  video.addEventListener('seeked', () => {
    if (!hasVideoFrameCallback && video.hasAttribute('data-ready')) showDoorFrame(Math.floor(video.currentTime * doorFrameRate));
    seek();
  });
  function wake() {
    if (!frame && !document.hidden && (exit || returnFlight || (armed && !waiting && (target !== null || (!manual && canAdvance()))))) {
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
    if (passage.readyState && passage.currentTime !== passageStart) passage.currentTime = passageStart;
    intro.removeAttribute('data-passage');
    intro.removeAttribute('data-passage-handoff');
    intro.removeAttribute('data-desk-reveal');
    shelf.style.removeProperty('--desk-reveal');
  }
  passage.addEventListener('playing', () => {
    if (exit) intro.setAttribute('data-passage', '');
  });
  function paintEntry(mediaTime) {
    if (mediaTime >= passageStart + .3) intro.setAttribute('data-passage-handoff', '');
    if (mediaTime < deskRevealStart) return;
    // Once the shoulder clears, the live desk owns the picture and only its controls and lighting develop.
    intro.setAttribute('data-desk-reveal', '');
    const reveal = easeBetween(mediaTime, deskRevealStart, roomStart - 1 / doorFrameRate);
    shelf.style.setProperty('--desk-reveal', String(reveal));
  }
  function followFrames(clip, isActive, paint) {
    if (!clip.requestVideoFrameCallback) return false;
    function follow(_, { mediaTime }) {
      if (isActive()) paint(mediaTime);
      clip.requestVideoFrameCallback(follow);
    }
    clip.requestVideoFrameCallback(follow);
    return true;
  }
  const entryFrameCallback = followFrames(passage, () => exit, paintEntry);
  const returnFrameCallback = followFrames(returnClip, () => returnFlight, paintReturn);
  function paintReturn(mediaTime) {
    // Let the live labels fade out over the same desk before the CRT shuts down.
    returnClip.style.opacity = String(easeBetween(mediaTime, returnStart, returnStart + .24));
    if (mediaTime < homeHoldStart) return;
    stageHome();
    document.body.dataset.radioReturn = 'settling';
    // Both layers now show the exact homepage pose and door light.
    returnShot.style.opacity = String(1 - easeBetween(mediaTime, homeHoldStart, homeHoldStart + .18));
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
    const grace = flight.started ? stallGraceMs : startGraceMs;
    if (clip.error || clip.ended || (exit && clip.currentTime >= roomStart) || reduced.matches || flight.idle >= grace) {
      finish();
      return;
    }
    if (!flight.started && (clip.readyState < 3 || clip.seeking ||
        clip.currentTime < (returnFlight ? returnStart : passageStart) - 1 / doorFrameRate)) return;
    if (clip.paused) {
      flight.started = true;
      clip.play().catch(error => {
        if ((returnFlight ?? exit) === flight && error.name !== 'AbortError') finish();
      });
    }
    if (returnFlight) {
      if (!returnFrameCallback) paintReturn(clip.currentTime);
    } else if (!entryFrameCallback) paintEntry(clip.currentTime);
  }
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
    if (!armed || exit) return;
    setWaiting(false);
    target = null;
    exit = newFlight();
    intro.setAttribute('data-exiting', '');
    syncDoorPoster();
    setControlsLocked(true);
    // Stage the live room behind the shot before the camera moves.
    pages.scrollTop = shelf.offsetTop;
    if (reduced.matches) { arrive(); return; }
    prepareClip(passage);
    video.pause();
    lastTick = performance.now();
    wake();
  }
  function tick(now) {
    frame = 0;
    const elapsed = lastTick ? Math.max(0, now - lastTick) : 0;
    const dt = Math.min(60, elapsed);
    lastTick = now;
    if (document.hidden) return;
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
        const lineTravel = limit / lines.length;
        const interval = cursor < lineTravel ? 600 : 2000;
        cursor += dt * speed * lineTravel / interval;
      }
      pages.scrollTop = Math.min(limit, cursor);
      if (cursor >= limit) {
        setWaiting(true);
        wantedTime = passageStart;
        seek();
      }
    }
    wake();
  }
  function render(line) {
    const atRoom = pages.scrollTop >= shelf.offsetTop - 1;
    if (!reduced.matches) {
      if (atRoom) prepareClip(returnClip);
      else {
        prepareClip(video);
        prepareClip(passage);
      }
    }
    if (exit || (returnFlight && !returnFlight.homeReady)) return;
    syncReveal(lines.find(item => !item.hidden), playbackSpeed(performance.now()));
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
    wantedTime = passageStart * progress;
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
    if (exit) return;
    boostUntil = -Infinity;
    syncReveal(visibleLine, 1);
    manual = true; target = null; cursor = pages.scrollTop;
    resumeAfterIdle();
  }
  pages.addEventListener('scroll', () => { if (manual) resumeAfterIdle(); }, { passive: true });
  const inIntro = () => armed && !pages.inert && document.body.dataset.phase === 'shelf' && !document.querySelector('#resume-dialog').open;
  function forward(fresh) {
    if (fresh && (waiting || !lines[lines.length - 1].hidden)) beginExit();
    else if (reduced.matches && fresh) next(lines.findIndex(line => !line.hidden));
  }
  let startTouch = null;
  pages.addEventListener('touchstart', event => {
    touching = true;
    startTouch = inIntro() && event.touches.length === 1
      ? { y: event.touches[0].clientY, ready: waiting || !lines[lines.length - 1].hidden, used: false } : null;
  }, { passive: true });
  pages.addEventListener('touchmove', event => {
    if (!startTouch || event.touches.length !== 1) return;
    const dy = startTouch.y - event.touches[0].clientY;
    if (dy < 0 && !exit) { takeControl(); return; }
    if (event.cancelable) event.preventDefault();
    const reachedThreshold = dy > (startTouch.ready ? 0 : 18);
    if (reachedThreshold && !startTouch.used) {
      startTouch.used = true;
      if (startTouch.ready || (!waiting && lines[lines.length - 1].hidden)) forward(true);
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
    const fresh = now - lastWheel > 135;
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
  return { render, wake, next, reset, returnHome, positionChanged, consumeWheel };
}
