function createRadioDoor({ pages, intro, shelf, reduced, lines, canAdvance, onArrive }) {
  const video = document.getElementById('radio-door');
  const returnClip = document.getElementById('radio-return');
  const returnShot = returnClip.parentElement;
  const cover = intro.querySelector('.story-viewport');
  const doorPoster = cover.querySelector('.radio-door-poster');
  const firstFrame = new Image();
  const placeholder = cover.querySelector('.door-placeholder');
  firstFrame.onload = () => {
    intro.dataset.doorWarm = '';
    placeholder.removeAttribute('data-placeholder');
  };
  firstFrame.onerror = () => placeholder.removeAttribute('data-placeholder');
  // Reuse the preloaded image, including its embedded URL in the offline edition.
  firstFrame.src = document.querySelector('link[rel="preload"][as="image"]').href;
  const wordmark = cover.querySelector('.radio-wordmark');
  const matte = wordmark.querySelector('.radio-wordmark-matte');
  const { width: matteWidth, height: matteHeight } = matte.viewBox.baseVal;
  const matteColumns = Number(matte.dataset.columns);
  const shotWidth = 960;
  const stage = document.getElementById('stage');
  const resumeAnchor = document.querySelector('#site-header .resume-anchor');
  const travel = () => Math.max(1, intro.offsetHeight - pages.clientHeight);
  const doorFrameRate = 24;
  const grippedFrame = 9;
  const ajarFrame = 14;
  const previewHoldTime = ajarFrame / doorFrameRate;
  // Each web clip ends on the destination still for six frames.
  const blendTime = 5 / doorFrameRate;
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
    const nextFrame = Math.max(0, Math.min(ajarFrame, index));
    if (nextFrame === displayedFrame) return;
    const x = nextFrame % matteColumns * matteWidth;
    const y = Math.floor(nextFrame / matteColumns) * matteHeight;
    matte.setAttribute('viewBox', `${x} ${y} ${matteWidth} ${matteHeight}`);
    displayedFrame = nextFrame;
  }
  function syncDoorPoster() {
    if (video.hasAttribute('data-ready')) return;
    if (intro.hasAttribute('data-awaiting-scroll')) showDoorFrame(ajarFrame);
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
  function prepareClip(clip) {
    if (clip.dataset.loading) return;
    clip.dataset.loading = 'true';
    clip.preload = 'auto';
    const source = clip.dataset.src;
    if (location.protocol === 'file:' || source.startsWith('data:')) {
      clip.src = source;
      return;
    }
    // The door scrubs both ways. Some static hosts ignore Range and cannot seek natively.
    fetch(source, { headers: { Range: 'bytes=0-0' } }).then(async response => {
      if (response.status === 206) {
        clip.src = source;
      } else if (response.ok) {
        clip.src = URL.createObjectURL(await response.blob());
      } else {
        clip.src = source;
      }
    }).catch(() => { clip.src = source; });
  }
  function clearReturn() {
    if (!returnFlight) return;
    returnFlight = null;
    returnClip.pause();
    returnShot.style.removeProperty('opacity');
    delete document.body.dataset.radioReturn;
    setControlsLocked(false);
  }
  function returnHome(done) {
    if (returnFlight) return true;
    if (reduced.matches || exit) return false;
    reset();
    armed = false;
    wantedTime = 0;
    prepareClip(video);
    seek();
    prepareClip(returnClip);
    returnFlight = { ...newFlight(), done };
    returnClip.muted = false;
    document.body.dataset.radioReturn = 'loading';
    setControlsLocked(true);
    if (returnClip.readyState && returnClip.currentTime !== 0) returnClip.currentTime = 0;
    lastTick = performance.now();
    tickFlight(0);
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
    if (!reduced.matches) {
      cover.querySelector('.story-scene').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
    }
    done();
  }
  function setWaiting(value) {
    waiting = value;
    intro.toggleAttribute('data-awaiting-scroll', value);
    syncDoorPoster();
  }
  const wheelBoostMs = 650;
  const firstLineMs = 600;
  const readingHoldMs = 3000;
  let boostUntil = -Infinity;
  let wheelSpeed = 1, revealSpeed = 1, visibleLine = null;
  let lineIntervalMs = firstLineMs;
  const playbackSpeed = now => now < boostUntil ? wheelSpeed : 1;
  function syncReveal(line, speed) {
    if (visibleLine === line && revealSpeed === speed) return;
    let revealMs = 0;
    for (const animation of line?.getAnimations({ subtree: true }) ?? []) {
      if (animation.animationName !== 'story-reveal') continue;
      revealMs = Math.max(revealMs, animation.effect.getComputedTiming().endTime);
      animation.updatePlaybackRate(speed);
    }
    lineIntervalMs = line === lines[0] ? firstLineMs : revealMs + readingHoldMs;
    visibleLine = line;
    revealSpeed = speed;
  }
  let lastWheel = -Infinity;
  function seek() {
    if (exit?.started || video.seeking || !Number.isFinite(video.duration)) return;
    const pose = Math.round(wantedTime * doorFrameRate) / doorFrameRate;
    // Seek inside the sample, including when rewinding after a previous visit.
    const seekTime = pose ? pose + .001 : 0;
    if (Math.abs(video.currentTime - seekTime) > .002) {
      video.currentTime = seekTime;
    } else if (video.readyState >= 2) {
      showDoorFrame(Math.round(video.currentTime * doorFrameRate));
      video.setAttribute('data-ready', '');
    }
  }
  video.addEventListener('loadeddata', seek);
  video.addEventListener('seeked', seek);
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
    setWaiting(false);
    setControlsLocked(false);
    cover.style.removeProperty('opacity');
    onArrive();
  }
  function paintFlight(clip, time) {
    if (!Number.isFinite(clip.duration)) return;
    const end = clip.duration - 1 / doorFrameRate;
    if (clip === video && exit?.started) {
      cover.style.opacity = String(1 - easeBetween(time, end - blendTime, end));
    } else if (clip === returnClip && returnFlight?.started) {
      // Once the camera is back outside, the home navigation can switch beneath the opaque film.
      if (time >= 124 / doorFrameRate) stageHome();
      // Keep the closing hand opaque. Only the copy fades in after the matched-frame cut.
      returnShot.style.opacity = String(easeBetween(time, 0, blendTime));
    }
  }
  for (const clip of [video, returnClip]) {
    if (!clip.requestVideoFrameCallback) continue;
    function follow(_, { mediaTime }) {
      paintFlight(clip, mediaTime);
      clip.requestVideoFrameCallback(follow);
    }
    clip.requestVideoFrameCallback(follow);
  }
  function playFlight(flight, clip, finish) {
    if (flight.playPending) return;
    flight.playPending = true;
    clip.play().catch(error => {
      if ((returnFlight ?? exit) !== flight || error.name === 'AbortError') return;
      if (error.name === 'NotAllowedError' && !clip.muted) {
        // A wheel gesture can start the film before the browser permits sound.
        clip.muted = true;
        wake();
      } else {
        finish();
      }
    }).finally(() => { flight.playPending = false; });
  }
  function restoreFlightSound(event) {
    const flight = returnFlight ?? exit;
    if (!flight || !event.isTrusted || document.hidden || document.querySelector('#resume-dialog').open) return;
    const clip = returnFlight ? returnClip : video;
    if (!clip.muted) return;
    clip.muted = false;
    playFlight(flight, clip, returnFlight ? finishReturn : arrive);
  }
  for (const gesture of ['click', 'keydown', 'touchend']) {
    window.addEventListener(gesture, restoreFlightSound, { passive: true });
  }
  function tickFlight(elapsed) {
    const flight = returnFlight ?? exit;
    const clip = returnFlight ? returnClip : video;
    const finish = returnFlight ? finishReturn : arrive;
    if (clip.currentTime === flight.mediaTime) flight.idle += elapsed;
    else {
      flight.mediaTime = clip.currentTime;
      flight.idle = 0;
    }
    const grace = flight.started ? stallGraceMs : startGraceMs;
    if (clip.error || (flight.started && clip.ended) || reduced.matches || flight.idle >= grace) {
      finish();
      return;
    }
    if (clip.readyState < 2 || clip.seeking) return;
    if (!flight.started && clip === video) {
      seek();
      if (clip.seeking || !clip.hasAttribute('data-ready')) return;
    }
    if (clip.paused) {
      flight.started = true;
      playFlight(flight, clip, finish);
    }
    if (!clip.requestVideoFrameCallback) paintFlight(clip, clip.currentTime);
  }
  function pauseFlight() {
    if ((exit || returnFlight) && (document.hidden || document.querySelector('#resume-dialog').open)) {
      lastTick = 0;
      video.pause();
      returnClip.pause();
    }
  }
  document.addEventListener('visibilitychange', pauseFlight);
  function beginExit() {
    if (!armed || exit) return;
    video.muted = false;
    if (!video.hasAttribute('data-ready')) wantedTime = displayedFrame / doorFrameRate;
    target = null;
    exit = newFlight();
    intro.setAttribute('data-exiting', '');
    setControlsLocked(true);
    // Stage the live room behind the shot before the camera moves.
    pages.scrollTop = shelf.offsetTop;
    if (reduced.matches) { arrive(); return; }
    // Continue on the same decoder and preview frame the reader just saw.
    prepareClip(video);
    lastTick = performance.now();
    tickFlight(0);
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
      } else if (!holdingFirstFrame && visibleLine) {
        const lineTravel = limit / lines.length;
        // Stop at the next beat while the old copy fades. Its fade is outside the new line's reading time.
        const nextBeat = Math.min(limit, Math.ceil((lines.indexOf(visibleLine) + 1) * lineTravel) + 1);
        if (cursor < nextBeat) cursor = Math.min(nextBeat, cursor + dt * speed * lineTravel / lineIntervalMs);
      }
      pages.scrollTop = Math.min(limit, cursor);
      if (cursor >= limit) {
        setWaiting(true);
        wantedTime = previewHoldTime;
        seek();
      }
    }
    wake();
  }
  function render(line) {
    const atRoom = pages.scrollTop >= shelf.offsetTop - 1;
    if (!reduced.matches) {
      if (atRoom) prepareClip(returnClip);
      else prepareClip(video);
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
    wantedTime = previewHoldTime * progress;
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
  const inIntro = () => !returnFlight && armed && !pages.inert && document.body.dataset.phase === 'shelf' && !document.querySelector('#resume-dialog').open;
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
  function enterFromNav() {
    if (exit) return true;
    if (!inIntro() || reduced.matches || pages.scrollTop >= shelf.offsetTop - 1) return false;
    beginExit();
    return true;
  }
  function finishTravelTo(hash) {
    if (hash === '#projects' && exit) arrive();
    else if (hash === '#about' && returnFlight) finishReturn();
    else return false;
    return true;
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
    cover.style.removeProperty('opacity');
    if (exit) setControlsLocked(false);
    intro.removeAttribute('data-exiting'); exit = null; manual = false; target = null;
    video.pause();
    if (video.currentTime > previewHoldTime + .01) video.removeAttribute('data-ready');
    boostUntil = -Infinity;
    syncReveal(visibleLine, 1);
    lastWheel = -Infinity; guardUntil = guardDirection = 0; positionChanged();
  }
  return { render, wake, next, reset, enterFromNav, returnHome, finishTravelTo, positionChanged, consumeWheel };
}
