const assetUrl = path => window.playroomAssets?.[path] ?? path;
const works = [
  { key: 'interface', title: 'Jogg 首页改版', type: 'PRODUCT DESIGN', recap: 'home', width: 1200, heights: [1084, 917, 959, 1000, 1234, 1250, 1150, 1100, 1084] },
  { key: 'engine', title: '移动端视频创作', type: 'MOBILE UX', recap: 'mobile', width: 1200, heights: [1017, 934, 984, 867, 1234, 1184, 1067, 1125, 867] },
  { key: 'bay', title: '造人流程改版', type: 'INTERACTION DESIGN', recap: 'avatar', width: 1440, heights: [1000, 1320, 1460, 1460, 1680, 1640, 1700, 1140] },
];
const byId = id => document.getElementById(id);
const shelf = byId('shelf'), stage = byId('stage'), room = byId('room');
const camera = byId('camera'), flight = byId('flight'), reader = byId('recapReader');
const enter = byId('enter'), eject = byId('eject'), theater = byId('theater');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let phase = 'shelf', session = 0, selected, progress = 0, target = 0, animationFrame;
const motions = new Set();
function setPhase(next) { document.body.dataset.phase = phase = next; }
function announce(text) { byId('status').textContent = text; }
const flightMs = 1340, seatMs = 350;
const totalMs = flightMs + seatMs;
let cartridgeTime = 0;
const crtGlass = byId('glass');
function renderBootPercent() {
  const state = crtGlass.dataset.cover;
  const percent = Math.floor(100 * cartridgeTime / totalMs);
  const text = state === 'unavailable' ? '加载失败' : `${percent}%`;
  if (crtGlass.dataset.bootLabel === text) return;
  crtGlass.dataset.bootLabel = text;
  room.style.setProperty('--digit-x', `${(percent % 10) / 9 * 100}%`);
  room.style.setProperty('--digit-y', `${Math.floor(percent / 10) * 10}%`);
}

// All tracks share one playhead. Rewinding from an interrupted insertion
// samples the same transforms, easing and opacity as the forward journey.
function track(node, frames, duration, easing = 'ease-in-out', delay = 0) {
  const motion = node.animate(frames, { duration, easing, delay, fill: 'forwards' });
  motion.pause();
  motion.currentTime = cartridgeTime;
  motions.add(motion);
}
function tween(duration, render) {
  return new Promise(resolve => {
    const start = performance.now();
    function tick(now) {
      const t = reduced.matches || !duration ? 1 : Math.min(1, Math.max(0, (now-start)/duration));
      render(t);
      if (t < 1) requestAnimationFrame(tick);
      else resolve();
    }
    tick(start);
  });
}
function runCartridge(to, id) {
  const from = cartridgeTime;
  return tween(Math.abs(to-from), t => {
    if (id !== session) return;
    cartridgeTime = from + (to-from)*t;
    if (to === totalMs) renderBootPercent();
    for (const motion of motions) motion.currentTime = cartridgeTime;
  });
}
const projectPreview = byId('projectPreview');
let previewAnchor;
function positionPreview() {
  if (!previewAnchor) return;
  const anchor = previewAnchor.getBoundingClientRect();
  const width = projectPreview.offsetWidth;
  const left = Math.max(8, Math.min(anchor.left + (anchor.width - width) / 2, innerWidth - width - 8));
  projectPreview.style.left = `${left}px`;
  projectPreview.style.top = `${byId('projectSwitch').getBoundingClientRect().bottom + 6}px`;
}
function showPreview(work, anchor) {
  previewAnchor = anchor;
  const image = projectPreview.querySelector('img');
  const cover = coverUrl(work);
  projectPreview.toggleAttribute('data-unavailable', !cover);
  image.onerror = () => projectPreview.setAttribute('data-unavailable', '');
  if (cover) image.src = cover;
  else image.removeAttribute('src');
  projectPreview.querySelector('figcaption').textContent = work.title;
  projectPreview.hidden = false;
  positionPreview();
}
function hidePreview() {
  previewAnchor = null;
  projectPreview.hidden = true;
}
window.addEventListener('resize', positionPreview);
works.forEach((work, index) => {
  const button = document.createElement('button');
  button.className = 'cart';
  button.setAttribute('aria-label', `插入${work.title}卡带`);
  button.innerHTML = `<img draggable="false" src="${assetUrl(`assets/${work.key}-cart.png`)}" alt=""><span class="caption"><small>0${index + 1}/</small>${work.title}</span>`;
  button.onpointerenter = () => button.classList.remove('landed');
  button.onclick = () => insert(work, button);
  byId('collection').append(button);

  const mini = document.createElement('button');
  mini.type = 'button';
  mini.onpointerenter = event => { if (event.pointerType !== 'touch') showPreview(work, mini); };
  mini.onpointerleave = mini.onblur = () => { if (previewAnchor === mini) hidePreview(); };
  mini.onfocus = () => { if (mini.matches(':focus-visible')) showPreview(work, mini); };
  mini.setAttribute('aria-label', `查看${work.title}`);
  mini.innerHTML = `<img src="${assetUrl(`assets/${work.key}-front.png`)}" alt="" draggable="false">`;
  mini.onclick = () => {
    hidePreview();
    if (phase !== 'viewing' || selected === button) return;
    jumpToRecap(index);
  };
  byId('projectSwitch').append(mini);
});
function coverUrl(work) {
  return work.recap && work.heights?.length ? assetUrl(`assets/recaps/${work.recap}-1.webp`) : null;
}
function unavailablePage(message) {
  const panel = document.createElement('div');
  panel.className = 'recap-unavailable';
  panel.textContent = message;
  return panel;
}
function prepareReader() {
  if (reader.childElementCount) return;
  for (const work of works) {
    const section = document.createElement('section');
    section.setAttribute('aria-label', work.title);
    const heights = work.recap ? work.heights ?? [] : [];
    if (!heights.length) section.append(unavailablePage(`${work.title} · 暂无复盘内容`));
    heights.forEach((height, index) => {
      const image = new Image(work.width, height);
      image.loading = 'lazy';
      image.onerror = () => image.replaceWith(unavailablePage(`${work.title} · 第 ${index + 1} 页加载失败`));
      image.alt = `${work.title}，第 ${index + 1} 页`;
      image.src = assetUrl(`assets/recaps/${work.recap}-${index + 1}.webp`);
      section.append(image);
    });
    reader.append(section);
  }
  const next = document.createElement('a');
  next.className = 'recap-next';
  next.href = '#ai';
  next.textContent = '下一章 · AI赋能　↓';
  next.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    continueToAI();
  };
  reader.lastElementChild.append(next);
}
function jumpToRecap(index) {
  const scroller = phase === 'viewing' ? theater : reader;
  scroller.scrollTop = reader.children[index].offsetTop;
  syncReaderSelection();
}
function syncReaderSelection() {
  if (phase !== 'viewing') return;
  const midpoint = theater.scrollTop + theater.clientHeight / 2;
  const index = Array.from(reader.children).findLastIndex(section => section.offsetTop <= midpoint);
  const button = byId('collection').children[index];
  if (!button || button === selected) return;
  selectWork(works[index], button);
  buildTracks();
  announce(`正在查看${works[index].title}`);
}
theater.addEventListener('scroll', () => {
  if (phase !== 'viewing') return;
  updateReadingChapter();
  if (!document.body.hasAttribute('data-reading-ai')) syncReaderSelection();
}, { passive: true });
let coverRequest = 0;
function updateScreen(work) {
  const request = ++coverRequest;
  const glass = byId('glass');
  const screen = byId('screen');
  const url = coverUrl(work);
  screen.style.backgroundImage = '';
  function setState(state, label) {
    glass.dataset.cover = state;
    renderBootPercent();
    glass.setAttribute('aria-label', `${work.title}，${label}`);
  }
  if (!url) {
    setState('unavailable', '暂无复盘内容');
    return;
  }
  setState('loading', '封面加载中');
  const image = new Image();
  image.onload = () => {
    if (request !== coverRequest) return;
    screen.style.backgroundImage = `url("${url}")`;
    setState('ready', '项目封面');
  };
  image.onerror = () => {
    if (request === coverRequest) setState('unavailable', '封面加载失败');
  };
  image.src = url;
}
function selectWork(work, button) {
  if (selected) selected.style.opacity = '';
  selected = button;
  selected.style.opacity = 0;
  flight.firstElementChild.src = button.querySelector('img').src;
  byId('flightFront').src = byId('mountedCart').src = assetUrl(`assets/${work.key}-front.png`);
  byId('screenTitle').textContent = work.title;
  byId('screenType').textContent = work.type;
  updateScreen(work);
  Array.from(byId('projectSwitch').children).forEach((mini, i) => {
    mini.setAttribute('aria-pressed', String(works[i] === work));
  });
}
async function insert(work, button) {
  if (phase !== 'shelf') return;
  const id = ++session;
  shelf.classList.add('in-view');
  const arrivals = shelf.getAnimations({ subtree: true }).filter(animation => animation.animationName === 'card-arrive');
  if (arrivals.length) {
    await Promise.allSettled(arrivals.map(animation => animation.finished));
    if (id !== session || !shelf.classList.contains('in-view')) return;
  }
  cartridgeTime = 0;
  selectWork(work, button);
  flight.hidden = stage.hidden = eject.hidden = false;
  setPhase('inserting');
  shelf.inert = true;
  eject.focus({ preventScroll:true });
  announce(`正在插入${work.title}`);
  buildTracks();
  await runCartridge(totalMs, id);
  if (id !== session) return;
  byId('mountedCart').hidden = false;
  flight.hidden = true;
  renderBootPercent();
  if (crtGlass.dataset.cover !== 'unavailable') {
    await new Promise(resolve => setTimeout(resolve, 180));
    if (id !== session) return;
  }
  byId('screen').classList.add('lit');
  setPhase('ready');
  enter.hidden = false;
  enter.focus({ preventScroll:true });
  enter.textContent = matchMedia('(pointer:coarse)').matches ? '上滑或轻触，进入作品　↑' : '向下滚动，进入作品　↓';
  announce(`${work.title}已开机，可以滚动或按回车进入作品`);
}
function buildTracks() {
  for (const motion of motions) motion.cancel();
  motions.clear();
  const front = byId('flightFront');
  const bounds = selected.getBoundingClientRect();
  Object.assign(flight.style, { left: `${bounds.left}px`, top: `${bounds.top}px`, width: `${bounds.width}px`, height: `${bounds.height}px` });
  const socket = byId('slot');
  const slot = {
    x: (innerWidth-room.offsetWidth)/2 + socket.offsetLeft,
    y: (innerHeight-room.offsetHeight)/2 + socket.offsetTop,
    width: socket.offsetWidth,
    height: socket.offsetHeight
  };
  const socketStyle = getComputedStyle(socket);
  const widthFraction = parseFloat(socketStyle.getPropertyValue('--case-width')) / 100;
  const seatedPercent = parseFloat(socketStyle.getPropertyValue('--seated-edge'));
  const dx = slot.x + slot.width / 2 - bounds.x - bounds.width / 2;
  const scale = slot.width * widthFraction / bounds.width;
  const dy = slot.y + slot.height / 2 - (bounds.y + bounds.height / 2) - bounds.height * scale / 2;
  const move = (x,y,s,angle=0) => `translate(${x}px,${y}px) scale(${s}) rotate(${angle}deg)`;
  const angle = parseFloat(getComputedStyle(selected).getPropertyValue('--tilt'));
  track(stage, [{ opacity: 0 }, { opacity: 1 }], 650);
  track(room, [{translate:'0 85svh'}, {translate:'0 0'}], 1020, 'cubic-bezier(.2,.75,.2,1)');
  track(front, [{opacity:0,offset:0}, {opacity:0,offset:.34}, {opacity:1,offset:.85}, {opacity:1}], flightMs);
  track(flight.firstElementChild, [{opacity:1,offset:0}, {opacity:1,offset:.34}, {opacity:0,offset:.85}, {opacity:0}], flightMs);
  track(flight,[
    {transform:move(0,0,1,angle),offset:0},
    {transform:move(dx*.23,-40,1.12,-5),offset:.24},
    {transform:move(dx,dy-24,scale),offset:.86},
    {transform:move(dx,dy,scale),offset:1}
  ], flightMs);
  track(flight,[
    { transform:move(dx,dy,scale), clipPath:'inset(0 0 0% 0)' },
    { transform:move(dx,dy+bounds.height*scale*seatedPercent/100,scale),clipPath:`inset(0 0 ${seatedPercent}% 0)` }
  ], seatMs, 'ease-in-out', flightMs);
}
// Leave enough overscan for both the rounded CRT corners and the bezel stickers.
const glassOverscan = 1.25;
const glassHandoff = .74;
function drawZoom(amount = progress, source = byId('glass')) {
  const measured = source instanceof DOMRect;
  const width = measured ? source.width : source.offsetWidth;
  const height = measured ? source.height : source.offsetHeight;
  if (!width || !height) return;
  const cx = (measured ? source.x : (innerWidth-room.offsetWidth)/2 + source.offsetLeft) + width/2;
  const cy = (measured ? source.y : (innerHeight-room.offsetHeight)/2 + source.offsetTop) + height/2;
  const scale = (Math.max(innerWidth/width, innerHeight/height) * glassOverscan) ** amount;
  camera.style.transform = `translate(${(1-scale)*cx+(innerWidth/2-cx)*amount}px,${(1-scale)*cy+(innerHeight/2-cy)*amount}px) scale(${scale})`;
  return scale;
}
let sharedZoom;
function measureSharedZoom() {
  camera.style.transform = '';
  const source = byId('glass').getBoundingClientRect();
  theater.hidden = false;
  theater.inert = true;
  theater.style.transform = '';
  theater.style.height = '';
  prepareReader();
  const index = Array.from(byId('collection').children).indexOf(selected);
  const page = reader.children[index].firstElementChild;
  if (page instanceof HTMLImageElement) page.loading = 'eager';
  // A wide display can show a crop from below the fold of the full-size page.
  theater.style.height = `${Math.max(innerHeight, reader.offsetTop + page.offsetHeight)}px`;
  jumpToRecap(index);
  const dest = page.getBoundingClientRect();
  const coverScale = Math.max(source.width / dest.width, source.height / dest.height);
  sharedZoom = { source, coverScale, centerX: dest.x + dest.width/2, centerY: dest.y + dest.height/2 };
}
function paintSharedZoom() {
  if (!sharedZoom) measureSharedZoom();
  const { source, coverScale, centerX, centerY } = sharedZoom;
  const approach = Math.min(1, progress / glassHandoff);
  const cameraScale = drawZoom(approach * (2 - approach), source);
  byId('screen').style.setProperty('--screen-label', Math.max(0, 1 - approach * 1.7));
  enter.style.opacity = Math.max(0, 1 - approach * 2);
  if (progress <= glassHandoff) {
    // Only the live CRT is painted while its physical surround is visible.
    theater.style.opacity = '0';
    return;
  }
  const reveal = (progress - glassHandoff) / (1 - glassHandoff);
  const rest = 1 - reveal * reveal * (3 - 2 * reveal);
  const scale = (coverScale * cameraScale) ** rest;
  // Match the full-bleed cover exactly before settling into the reader layout.
  const x = rest * (innerWidth / 2 - centerX * scale);
  const y = rest * (innerHeight / 2 - centerY * scale);
  theater.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  theater.style.opacity = Math.min(1, reveal * 7);
}
function clearSharedZoom() {
  sharedZoom = null;
  for (const property of ['transform', 'opacity', 'height']) theater.style.removeProperty(property);
  byId('screen').style.removeProperty('--screen-label');
  enter.style.opacity = '';
  theater.inert = false;
}
function zoomTick() {
  if (phase !== 'ready') return;
  progress += (target-progress)*(reduced.matches ? 1 : .17);
  if(Math.abs(target-progress)<.001) progress=target;
  paintSharedZoom();
  if (progress === 0) {
    theater.hidden = true;
    clearSharedZoom();
  } else if (progress===1) {
    clearSharedZoom();
    setPhase('viewing'); enter.hidden=true; theater.hidden=false;
    aiPage.hidden = false;
    reader.scrollTop = 0;
    jumpToRecap(Array.from(byId('collection').children).indexOf(selected));
    reader.focus({ preventScroll:true });
  } else if(progress!==target) animationFrame=requestAnimationFrame(zoomTick);
}
function zoom(next) {
  if (phase !== 'ready') return;
  target=Math.min(1,Math.max(0,next));
  cancelAnimationFrame(animationFrame);
  animationFrame=requestAnimationFrame(zoomTick);
}
// Fade the native reader over a stationary room, keeping its scroll position intact.
let readerFade;
async function leaveReader() {
  setPhase('leaving-reader');
  hidePreview();
  theater.inert = true;
  eject.hidden = true;
  progress = target = 0;
  camera.style.transform = '';
  if (!reduced.matches) {
    readerFade = theater.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'both' });
    try { await readerFade.finished; } catch { return false; }
    readerFade.cancel();
    readerFade = null;
  }
  theater.hidden = true;
  aiPage.hidden = true;
  clearSharedZoom();
  return true;
}
async function reset() {
  if (phase === 'shelf' || phase === 'returning' || phase === 'leaving-reader') return;
  if (phase === 'viewing' && !(await leaveReader())) return;
  const id = ++session;
  const zoomFrom = progress;
  hidePreview();
  setPhase('returning');
  cancelAnimationFrame(animationFrame);
  eject.hidden = enter.hidden = true;
  if (!sharedZoom) theater.hidden = true;
  await tween(560 * zoomFrom, t => {
    progress = zoomFrom * (1 - t*t*(3-2*t));
    if (sharedZoom) paintSharedZoom();
    else drawZoom();
  });
  theater.hidden = true;
  clearSharedZoom();
  byId('screen').classList.remove('lit');
  flight.hidden = false;
  byId('mountedCart').hidden = true;
  await runCartridge(0, id);
  closeRecap();
  if (location.hash === '#recap-end') history.replaceState(null, '', '#projects');
  selected.focus({ preventScroll: true });
  announce('已退出复盘');
}
function closeRecap() {
  readerFade?.cancel();
  readerFade = null;
  clearSharedZoom();
  theater.scrollTop = 0;
  aiPage.hidden = true;
  document.body.removeAttribute('data-reading-ai');
  siteHeader.classList.remove('over-ai');
  for (const motion of motions) motion.cancel();
  motions.clear();
  byId('screen').classList.remove('lit');
  byId('mountedCart').hidden = true;
  camera.style.transform=''; progress=target=0;
  flight.hidden=stage.hidden=enter.hidden=eject.hidden=theater.hidden=true;
  setPhase('shelf'); shelf.inert=false; selected.classList.add('landed'); selected.style.opacity=''; 
}
function continueToAI() {
  if (phase !== 'viewing') return;
  hidePreview();
  theater.scrollTo({ top: aiPage.offsetTop, behavior: reduced.matches ? 'instant' : 'smooth' });
  aiPage.focus({ preventScroll: true });
}
enter.onclick=()=>zoom(1); eject.onclick=reset;
const pages = byId('pages');
const intro = byId('intro');
const aiPage = byId('ai');
const lines = [...intro.querySelectorAll('.story-line')];
const poses = [...intro.querySelectorAll('.story-art > img')];
const storyProps = [...intro.querySelectorAll('.story-props img')];
intro.style.setProperty('--beats', lines.length);
const siteHeader = byId('site-header');
let currentLine = -1;

const resumeDialog = byId('resume-dialog');
const storyInterval = 2700;
let autoplay = !reduced.matches;
let storyTimer;
const doorStory = createRadioDoor({ pages, intro, shelf, reduced, lines, storyInterval: 2300,
  canAdvance: () => autoplay && !resumeDialog.open && !document.hidden && phase === 'shelf',
  onArrive: () => { shelf.focus({ preventScroll: true }); renderStory(); }
});

function storyCanPlay() {
  return autoplay && aiPage.hidden && !document.hidden && !resumeDialog.open && phase === 'shelf'
    && pages.scrollTop <= intro.offsetHeight - pages.clientHeight;
}
function nextStoryLine() {
  if (doorStory.enabled()) { doorStory.next(currentLine); return; }
  const next = (currentLine + 1) % lines.length;
  const step = (intro.offsetHeight - pages.clientHeight) / lines.length;
  pages.scrollTo({ top: Math.ceil(next * step), behavior: 'instant' });
  renderStory();
}
const storyNext = byId('story-next');
storyNext.addEventListener('click', nextStoryLine);

const radioCursor = byId('radio-cursor');
const cursorImages = [radioCursor.src, ...storyProps.map(prop => prop.src)];
const lineCursorIndices = lines.map(line => storyProps.findIndex(prop => prop.dataset.prop === line.dataset.prop) + 1);
function syncRadioCursor(line) {
  const index = lineCursorIndices[line];
  if (index === undefined || index === cursorIndex) return;
  cursorIndex = index;
  cursorDistance = 0;
  radioCursor.src = cursorImages[index];
}
const cursorStep = 90;
let cursorIndex = 0;
let cursorDistance = 0;
let lastCursorPoint;
function advanceRadioCursor(distance) {
  cursorDistance += distance;
  if (cursorDistance < cursorStep) return;
  cursorDistance %= cursorStep;
  cursorIndex = (cursorIndex + 1) % cursorImages.length;
  radioCursor.src = cursorImages[cursorIndex];
}
function placeRadioCursor(x, y) {
  const rect = storyNext.getBoundingClientRect();
  storyNext.style.setProperty('--cursor-x', `${x - rect.left}px`);
  storyNext.style.setProperty('--cursor-y', `${y - rect.top}px`);
  storyNext.toggleAttribute('data-tracking', true);
}
function hideRadioCursor() {
  storyNext.removeAttribute('data-tracking');
  lastCursorPoint = null;
  cursorDistance = 0;
}
function trackRadioPointer(event) {
  if (event.pointerType === 'touch') return;
  if (document.documentElement.dataset.theme !== 'radio') return;
  if (lastCursorPoint) {
    advanceRadioCursor(Math.hypot(event.clientX - lastCursorPoint.x, event.clientY - lastCursorPoint.y));
  }
  lastCursorPoint = { x: event.clientX, y: event.clientY };
  placeRadioCursor(event.clientX, event.clientY);
}
storyNext.addEventListener('pointerenter', trackRadioPointer);
storyNext.addEventListener('pointermove', trackRadioPointer);
storyNext.addEventListener('pointerleave', hideRadioCursor);
storyNext.addEventListener('pointercancel', hideRadioCursor);
window.addEventListener('blur', hideRadioCursor);
storyNext.addEventListener('wheel', event => {
  if (event.ctrlKey || document.documentElement.dataset.theme !== 'radio') return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? pages.clientHeight : 1;
  if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
    advanceRadioCursor(Math.hypot(event.deltaX, event.deltaY) * unit);
  } else {
    syncRadioCursor(currentLine);
  }
  placeRadioCursor(event.clientX, event.clientY);
}, { passive: true });
// Touch scrolling can cancel pointer events. Keep cycling the parked icon during a swipe.
let touchY;
storyNext.addEventListener('touchstart', event => { touchY = event.touches[0].clientY; }, { passive: true });
storyNext.addEventListener('touchmove', event => {
  const y = event.touches[0].clientY;
  if (document.documentElement.dataset.theme === 'radio' && touchY != null) advanceRadioCursor(Math.abs(y - touchY));
  touchY = y;
}, { passive: true });
function scheduleStory() {
  clearTimeout(storyTimer);
  if (doorStory.enabled()) { doorStory.wake(); return; }
  if (!storyCanPlay()) return;
  storyTimer = setTimeout(() => {
    if (storyCanPlay()) nextStoryLine();
  }, storyInterval);
}
function setAutoplay(enabled) {
  autoplay = enabled;
  intro.querySelector('.story-copy').setAttribute('aria-live', enabled ? 'off' : 'polite');
  scheduleStory();
}
reduced.addEventListener('change', () => setAutoplay(!reduced.matches));
document.addEventListener('visibilitychange', scheduleStory);
resumeDialog.addEventListener('close', scheduleStory);

// Keep an intact reading copy for assistive technology; stagger only the visible glyphs.
for (const line of lines) {
  const plain = document.createElement('span');
  plain.className = 'sr';
  plain.textContent = line.textContent;
  const visible = document.createElement('span');
  visible.setAttribute('aria-hidden', 'true');
  visible.append(...line.childNodes);
  let order = 0;
  const walker = document.createTreeWalker(visible, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const fragment = document.createDocumentFragment();
    for (const token of node.textContent.match(/(?:[A-Za-z0-9/]+)|\s+|./gu) || []) {
      if (token.trim() === '') { fragment.append(token); continue; }
      const word = document.createElement('span');
      word.className = 'story-word';
      for (const char of token) {
        const glyph = document.createElement('span');
        glyph.className = 'story-char';
        glyph.style.setProperty('--delay', `${order++ * 17}ms`);
        glyph.textContent = char;
        word.append(glyph);
      }
      fragment.append(word);
    }
    node.replaceWith(fragment);
  }
  line.append(plain, visible);
}
function renderStory() {
  const travel = Math.max(1, intro.offsetHeight - pages.clientHeight);
  const next = Math.min(lines.length - 1, Math.max(0, Math.floor(pages.scrollTop / travel * lines.length)));
  const onShelf = !intro.hasAttribute('data-exiting') && pages.scrollTop >= shelf.offsetTop - siteHeader.offsetHeight / 2;
  const inAI = document.body.hasAttribute('data-reading-ai');
  siteHeader.classList.toggle('over-shelf', onShelf || inAI);
  for (const [button, active] of [[byId('nav-about'), !inAI && !onShelf], [byId('nav-projects'), !inAI && onShelf], [byId('nav-ai'), inAI]]) {
    if (active) button.setAttribute('aria-current', 'location');
    else button.removeAttribute('aria-current');
  }
  if (next !== currentLine) {
    if (currentLine >= 0) lines[currentLine].hidden = true;
    lines[next].hidden = false;
    if (doorStory.enabled()) syncRadioCursor(next);
  }
  doorStory.render(next);
  scheduleStory();
  if (next === currentLine) return;
  const poseIndex = next === lines.length - 1 ? 1 : next % poses.length;
  poses.forEach((pose, index) => { pose.hidden = index !== poseIndex; });
  for (const prop of storyProps) prop.hidden = prop.dataset.prop !== lines[next].dataset.prop;
  currentLine = next;
}
pages.addEventListener('scroll', renderStory, { passive: true });
window.addEventListener('resize', renderStory);
renderStory();
setAutoplay(autoplay);
const shelfIsOpen = () => pages.scrollTop >= shelf.offsetTop - 1;
new IntersectionObserver(([entry]) => {
  if (entry.intersectionRatio >= .6) shelf.classList.add('in-view');
  else if (!entry.isIntersecting) shelf.classList.remove('in-view');
}, { root: pages, threshold: [0, .6] }).observe(shelf);
const themeTrigger = byId('nav-style');
const themePicker = themeTrigger.parentElement;
const themeOptions = byId('theme-options');
function showThemeOptions(open) {
  themeTrigger.setAttribute('aria-expanded', String(open));
  themeOptions.hidden = !open;
}
function markSelectedTheme() {
  for (const option of themeOptions.children) {
    option.setAttribute('aria-pressed', String(option.dataset.theme === document.documentElement.dataset.theme));
  }
}
markSelectedTheme();
themePicker.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') showThemeOptions(true);
});
themePicker.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !themeOptions.contains(document.activeElement)) showThemeOptions(false);
});
themeTrigger.onclick = event => showThemeOptions(event.pointerType === 'mouse' || themeOptions.hidden);
themeOptions.addEventListener('click', event => {
  const option = event.target.closest('button[data-theme]');
  if (!option) return;
  doorStory.reset();
  applyTheme(option.dataset.theme);
  renderStory();
  try { localStorage.setItem('playroom.theme', option.dataset.theme); } catch {}
  markSelectedTheme();
  themeTrigger.focus({ preventScroll: true });
  showThemeOptions(false);
});
themePicker.addEventListener('focusout', event => {
  if (!themePicker.contains(event.relatedTarget)) showThemeOptions(false);
});
document.addEventListener('pointerdown', event => {
  if (!themePicker.contains(event.target)) showThemeOptions(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || themeOptions.hidden) return;
  if (themePicker.contains(document.activeElement)) themeTrigger.focus({ preventScroll: true });
  showThemeOptions(false);
  event.stopPropagation();
});
const aiStrip = byId('ai-strip');
const aiPrev = byId('ai-prev');
const aiNext = byId('ai-next');
function updateStripControls() {
  aiPrev.disabled = aiStrip.scrollLeft <= 1;
  aiNext.disabled = aiStrip.scrollLeft >= aiStrip.scrollWidth - aiStrip.clientWidth - 1;
}
function stepStrip(direction) {
  const distance = aiStrip.firstElementChild.offsetWidth + parseFloat(getComputedStyle(aiStrip).columnGap);
  aiStrip.scrollBy({ left: direction * distance, behavior: reduced.matches ? 'instant' : 'smooth' });
}
aiPrev.onclick = () => stepStrip(-1);
aiNext.onclick = () => stepStrip(1);
aiStrip.addEventListener('scroll', updateStripControls, { passive: true });
new ResizeObserver(updateStripControls).observe(aiStrip);
const aiAnchors = new Set(['#ai', ...Array.from(aiPage.querySelectorAll('.ai-strip a'), link => link.hash)]);
function openRecapEnd() {
  const last = works.length - 1;
  pages.scrollTop = shelf.offsetTop;
  const card = byId('collection').children[last];
  selectWork(works[last], card);
  shelf.inert = true;
  stage.hidden = eject.hidden = theater.hidden = false;
  byId('mountedCart').hidden = false;
  byId('screen').classList.add('lit');
  setPhase('viewing');
  cartridgeTime = totalMs;
  buildTracks();
  progress = target = 1;
  drawZoom();
  prepareReader();
  aiPage.hidden = false;
  theater.scrollTop = aiPage.offsetTop - theater.clientHeight;
  reader.focus({ preventScroll: true });
  announce(`已回到${works[last].title}末尾`);
}
function updateReadingChapter() {
  const inAI = theater.scrollTop >= aiPage.offsetTop - 1;
  if (inAI === document.body.hasAttribute('data-reading-ai')) return;
  document.body.toggleAttribute('data-reading-ai', inAI);
  siteHeader.classList.toggle('over-ai', inAI);
  hidePreview();
  if (inAI && !aiAnchors.has(location.hash)) history.replaceState(null, '', '#ai');
  if (!inAI && aiAnchors.has(location.hash)) history.replaceState(null, '', '#recap-end');
  renderStory();
}
function syncSection() {
  const hash = location.hash;
  if (hash === '#about' && phase === 'shelf' && shelfIsOpen() && doorStory.returnHome(() => {
    renderStory();
    intro.focus({ preventScroll: true });
  })) return;
  doorStory.reset();
  if (phase === 'leaving-reader') closeRecap();
  if (aiAnchors.has(hash) || hash === '#recap-end') {
    if (phase !== 'viewing') openRecapEnd();
    if (hash === '#recap-end') theater.scrollTop = aiPage.offsetTop - theater.clientHeight;
    else {
      byId(hash.slice(1)).scrollIntoView({ block: 'start' });
      aiPage.focus({ preventScroll: true });
    }
    updateReadingChapter();
  } else {
    if (phase === 'viewing') closeRecap();
    if (hash === '#projects' || hash === '#about') pages.scrollTop = hash === '#projects' ? shelf.offsetTop : 0;
  }
  doorStory.positionChanged();
  renderStory();
}
function goToSection(hash) {
  if (location.hash !== hash) history.pushState(null, '', hash);
  syncSection();
}
window.addEventListener('hashchange', syncSection);
byId('nav-about').onclick = () => goToSection('#about');
byId('nav-projects').onclick = () => goToSection('#projects');
byId('nav-ai').onclick = () => goToSection('#ai');
syncSection();
byId('nav-resume').onclick = () => {
  byId('copy-result').textContent = '';
  window.PlayroomBadge.close();
  resumeDialog.showModal();
  scheduleStory();
};
byId('copy-invite').onclick = async () => {
  try {
    await navigator.clipboard.writeText(byId('invite-text').value);
    byId('copy-result').textContent = '已复制';
  } catch {
    byId('invite-text').select();
    byId('copy-result').textContent = '请手动复制选中的文字';
  }
};
function atFirstCover() {
  return phase === 'viewing' && theater.scrollTop <= 1 && selected === byId('collection').firstElementChild;
}
async function returnToComputer() {
  if (!(await leaveReader())) return;
  setPhase('ready');
  eject.hidden = enter.hidden = false;
  enter.focus({ preventScroll: true });
  announce('已返回电脑，卡带 1 仍在机内');
}
// A wheel sequence that reached the cover from below must finish there.
// Only count a fresh upward sequence that started on the cover.
let lastWheelTime = -Infinity, coverWheelDistance = null;
let pendingInsert = false;
let holdUpwardWheel = false;
window.addEventListener('wheel', event => {
  if (resumeDialog.open || event.ctrlKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const distance = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  const now = performance.now();
  if (doorStory.consumeWheel(distance, now)) { event.preventDefault(); return; }
  const freshGesture = now - lastWheelTime > 220;
  if (freshGesture || distance > 0) holdUpwardWheel = false;
  if (freshGesture) coverWheelDistance = atFirstCover() && distance < 0 ? 0 : null;
  lastWheelTime = now;
  // Consume the momentum of a backward gesture at the page it just reached.
  if (holdUpwardWheel) {
    event.preventDefault();
    return;
  }
  if (!atFirstCover() || distance > 0) coverWheelDistance = null;
  if (phase === 'viewing') {
    if (coverWheelDistance !== null && distance < 0) {
      event.preventDefault();
      coverWheelDistance -= distance;
      if (coverWheelDistance >= 180) {
        coverWheelDistance = null;
        holdUpwardWheel = true;
        returnToComputer();
      }
    } else if (!theater.contains(event.target)) {
      event.preventDefault();
      theater.scrollTop += distance;
    }
    return;
  }
  if (phase === 'shelf') {
    if (distance < 0) {
      ++session;
      if (shelfIsOpen() && doorStory.enabled()) {
        event.preventDefault();
        goToSection('#about');
        return;
      }
    }
    if (distance > 0 && shelfIsOpen()) {
      event.preventDefault();
      if (!pendingInsert) {
        const card = document.elementFromPoint(event.clientX, event.clientY)?.closest('#collection .cart') ?? byId('collection').firstElementChild;
        pendingInsert = true;
        insert(works[Array.from(card.parentNode.children).indexOf(card)], card).finally(() => { pendingInsert = false; });
      }
    } else if (!pages.contains(event.target)) {
      event.preventDefault();
      pages.scrollTop += distance;
    }
    return;
  }
  event.preventDefault();
  if (phase !== 'ready') return;
  if (distance < 0 && target === 0) {
    holdUpwardWheel = true;
    reset();
    return;
  }
  zoomFromScroll(distance / 740, 740);
  if (distance < 0 && target === 0) holdUpwardWheel = true;
}, { passive: false, capture: true });
function zoomFromScroll(delta, pixelsPerZoom) {
  const next = target + delta;
  target = Math.min(1, Math.max(0, next));
  cancelAnimationFrame(animationFrame);
  progress = target;
  zoomTick();
  if (next > 1 && phase === 'viewing') theater.scrollTop += (next - 1) * pixelsPerZoom;
}
let lastTouchY = 0, coverTouch = null, shelfTouch = null;
window.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  lastTouchY = touch.clientY;
  shelfTouch = doorStory.enabled() && phase === 'shelf' && shelfIsOpen() && event.touches.length === 1
    ? { x: touch.clientX, y: touch.clientY } : null;
  coverTouch = event.touches.length === 1 && atFirstCover() ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });
window.addEventListener('touchmove', event => {
  if (event.touches.length !== 1 || resumeDialog.open) return;
  const touch = event.touches[0];
  if (shelfTouch) {
    const pull = touch.clientY - shelfTouch.y;
    if (pull > 0 && pull > Math.abs(touch.clientX - shelfTouch.x)) {
      if (event.cancelable) event.preventDefault();
      if (pull > 20) { shelfTouch = null; goToSection('#about'); }
      return;
    }
  }
  if (coverTouch) {
    const pull = touch.clientY - coverTouch.y;
    if (pull > 0 && pull > Math.abs(touch.clientX - coverTouch.x) && event.cancelable) {
      event.preventDefault();
      return;
    }
    coverTouch = null;
  }
  if (phase === 'ready' || (phase === 'viewing' && !theater.contains(event.target))) {
    event.preventDefault();
    const distance = lastTouchY - touch.clientY;
    if (phase === 'ready') zoomFromScroll(distance / 300, 300);
    else theater.scrollTop += distance;
    lastTouchY = touch.clientY;
  }
}, { passive: false });
window.addEventListener('touchend', event => {
  if (coverTouch && atFirstCover() && !resumeDialog.open) {
    const touch = event.changedTouches[0];
    const pull = touch.clientY - coverTouch.y;
    if (pull >= 100 && pull > Math.abs(touch.clientX - coverTouch.x)) returnToComputer();
  }
  coverTouch = null;
}, { passive: true });
window.addEventListener('touchcancel', () => { coverTouch = null; }, { passive: true });
window.addEventListener('keydown',e=>{
  if (e.key === 'Escape') {
    if (previewAnchor) hidePreview();
    else reset();
  }
  if(phase==='ready' && (e.key==='ArrowDown'||e.key==='ArrowUp')) { e.preventDefault(); zoom(target+(e.key==='ArrowDown'?.25:-.25)); }
  if(phase==='ready' && e.key==='Enter' && e.target!==eject) { e.preventDefault(); zoom(1); }
});
window.addEventListener('resize', () => {
  if (phase !== 'shelf') {
    buildTracks();
    if (sharedZoom) { measureSharedZoom(); paintSharedZoom(); }
    else drawZoom();
  }
});
