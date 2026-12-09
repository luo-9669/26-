const assetUrl = path => window.playroomAssets?.[path] ?? path;
const byId = id => document.getElementById(id);
const shelf = byId('shelf'), stage = byId('stage');
const projectSwitch = byId('projectSwitch');
const flight = byId('flight'), reader = byId('recapReader');
const flightDirectoryCard = byId('flightDirectoryCard');
const crtScreen = byId('screen'), theater = byId('theater');
const wallShelf = byId('radio-wall-shelf');
const navProjects = byId('nav-projects');
const rackDirectoryButtons = [];
const directoryPanel = byId('project-directory');
const roomShade = stage.querySelector('.radio-room-shade');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const catalog = window.playroomCaseGroups.flatMap(group => group.works);
const featuredIds = ['chanjing-web-create', 'chanjing-web-ppt', 'chanjing-app-home'];
const featuredWorks = featuredIds.map(id => catalog.find(work => work.id === id)).filter(Boolean);
const works = [...featuredWorks, ...catalog.filter(work => !featuredIds.includes(work.id))];
const wordSegments = new Intl.Segmenter('zh-CN', { granularity: 'word' });
const cartridgeButtons = [];
const readerButtons = new Map();
const rackTitles = new Map();
const rackTextMetrics = document.createElement('canvas').getContext('2d');
const rackLabelResize = new ResizeObserver(entries => {
  for (const { target, contentRect } of entries) {
    const { width, height } = contentRect;
    if (!width || !height) continue;
    const { fontSize, fontWeight, fontFamily } = getComputedStyle(target);
    const maxSize = parseFloat(fontSize);
    rackTextMetrics.font = `${fontWeight} ${fontSize} ${fontFamily}`;
    for (const title of target.children) {
      const metrics = rackTextMetrics.measureText(title.textContent);
      const lineHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent || maxSize;
      const size = maxSize * Math.min(1, width / metrics.width, height / lineHeight);
      title.style.fontSize = `${Math.floor(size * 4) / 4}px`;
    }
  }
});
const shelfHover = matchMedia('(hover: hover)');
const rackThemes = [
  { name: '蝉镜', themes: ['app', 'studio'] },
  { name: 'Jogg', themes: ['jogg'] },
  { name: '蝉圈圈', themes: ['circle'] },
];
let phase = 'shelf', session = 0, selected, progress = 0, target = 0, animationFrame;
let selectedArt, directoryTakeoff;
const motions = new Set();
function setPhase(next) {
  document.body.dataset.phase = phase = next;
  crtScreen.disabled = next !== 'ready';
  syncShelfControls();
  syncRackTitle();
}
function syncShelfControls() {
  if (phase === 'shelf') return;
  const canSelectInRoom = !directoryTakeoff && (phase === 'inserting' || (phase === 'ready' && progress === 0));
  shelf.inert = !canSelectInRoom;
}
function announce(text) { byId('status').textContent = text; }
const flightMs = 950, seatMs = 200;
const totalMs = flightMs + seatMs;
let cartridgeTime = 0;
const crtGlass = byId('glass');
const crtCover = byId('screen-cover');
const bootProgress = byId('boot-progress');
function renderBootPercent() {
  const percent = Math.floor(100 * cartridgeTime / totalMs);
  const text = crtGlass.dataset.cover === 'unavailable' ? '加载失败' : `${percent}% 完成`;
  if (bootProgress.textContent !== text) bootProgress.textContent = text;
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
function runCartridge(to, id, duration = Math.abs(to - cartridgeTime)) {
  const from = cartridgeTime;
  return tween(duration, t => {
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
  projectPreview.style.top = `${projectSwitch.getBoundingClientRect().bottom + 6}px`;
}
function showPreview(work, anchor) {
  previewAnchor = anchor;
  const image = projectPreview.querySelector('img');
  const cover = coverUrl(work);
  projectPreview.removeAttribute('data-unavailable');
  image.onerror = () => projectPreview.setAttribute('data-unavailable', '');
  image.src = cover;
  projectPreview.hidden = false;
  positionPreview();
}
function hidePreview() {
  previewAnchor = null;
  projectPreview.hidden = true;
}
window.addEventListener('resize', positionPreview);
projectSwitch.addEventListener('scroll', positionPreview, { passive: true });
function caseElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}
function cartridgeImage(path) {
  const image = new Image(261, 168);
  image.alt = '';
  image.draggable = false;
  image.src = assetUrl(path);
  return image;
}
function workName(work) {
  return work.group ? `${work.group} · ${work.title}` : work.title;
}
function readerProjectName(work) {
  return work.group === 'Jogg Web' ? work.group : workName(work);
}
function syncRackTitle() {
  const hovered = shelfHover.matches && wallShelf.querySelector('.cart:enabled:hover');
  const active = hovered || wallShelf.querySelector('.cart:enabled:focus-visible');
  for (const [button, title] of rackTitles) {
    title.classList.toggle('is-current', button === active);
  }
}
for (const event of ['pointerover', 'pointerout', 'focusin', 'focusout']) {
  wallShelf.addEventListener(event, () => requestAnimationFrame(syncRackTitle));
}
for (const work of works) {
  const button = caseElement('button', 'cart');
  button.type = 'button';
  button.dataset.caseTheme = work.theme;
  button.setAttribute('aria-label', `插入${workName(work)}卡带`);
  const art = cartridgeImage(work.front);
  art.className = 'cart-art';
  button.append(art);
  button.onclick = () => insert(work, button);
  cartridgeButtons.push(button);
  const rackTitle = caseElement('span', 'rack-work-name', work.title);
  rackTitle.setAttribute('aria-hidden', 'true');
  rackTitles.set(button, rackTitle);
}

for (const [name, chapters] of Map.groupBy(works, readerProjectName)) {
  const [work] = chapters;
  const index = works.indexOf(work);
  const previous = works[index - 1];
  const startsGroup = previous && !rackThemes.some(({ themes }) =>
    themes.includes(previous.theme) && themes.includes(work.theme));
  const mini = caseElement('button', startsGroup ? 'project-group-start' : '');
  mini.type = 'button';
  mini.setAttribute('aria-label', `查看${name}`);
  mini.setAttribute('aria-controls', chapters.map(chapter => chapter.id).join(' '));
  mini.setAttribute('aria-pressed', 'false');
  mini.append(cartridgeImage(work.front));
  mini.onpointerenter = event => {
    if (event.pointerType !== 'touch') showPreview(work, mini);
  };
  mini.onpointerleave = mini.onblur = () => { if (previewAnchor === mini) hidePreview(); };
  mini.onfocus = () => { if (mini.matches(':focus-visible')) showPreview(work, mini); };
  mini.onclick = () => {
    if (phase === 'viewing') jumpToRecap(index);
  };
  projectSwitch.append(mini);
  readerButtons.set(name, mini);
}
for (const { name, themes } of rackThemes) {
  const rack = caseElement('div', 'cartridge-rack');
  const face = caseElement('span', 'rack-face');
  const label = caseElement('span', 'rack-name');
  const category = caseElement('span', 'rack-category', name);
  const cards = caseElement('div', 'rack-cards');
  const buttons = cartridgeButtons.filter(button => themes.includes(button.dataset.caseTheme));
  rack.dataset.caseTheme = themes[0];
  category.id = `rack-name-${themes[0]}`;
  rack.setAttribute('role', 'group');
  rack.setAttribute('aria-labelledby', category.id);
  label.append(category, ...buttons.map(button => rackTitles.get(button)));
  const toggle = caseElement('button', 'rack-directory-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-label', `打开${name}项目目录，共 ${buttons.length} 个项目`);
  toggle.setAttribute('aria-controls', 'project-directory');
  toggle.setAttribute('aria-expanded', 'false');
  rackDirectoryButtons.push(toggle);
  face.append(label, toggle);
  cards.append(...buttons);
  rack.append(face, cards);
  wallShelf.append(rack);
  rackLabelResize.observe(label);

  buttons.forEach((button, position) => {
    button.style.setProperty('--stack-depth', position);
    button.style.setProperty('--card-layer', buttons.length - position);
  });
}

const guideTarget = wallShelf.querySelector('.cartridge-rack');
if (guideTarget) {
  guideTarget.classList.add('show-click-guide');
  wallShelf.addEventListener('click', () => guideTarget.classList.remove('show-click-guide'), {
    capture: true, once: true,
  });
}

function coverUrl(work) {
  return assetUrl(work.cover);
}
function caseSection({ label, title, body, points = [] }) {
  const section = caseElement('section', 'case-decision');
  section.append(
    caseElement('p', 'case-label', label),
    caseElement('h3', '', title),
    caseElement('p', 'case-paragraph', body),
  );
  if (points.length) {
    const list = caseElement('ul', 'case-points');
    list.append(...points.map(point => caseElement('li', '', point)));
    section.append(list);
  }
  return section;
}

function caseComparison(workId, { task, competitors, observation, hypothesis, decision, verification }) {
  const section = caseElement('section', 'case-comparison');
  const heading = caseElement('h3', '', '同任务竞品对比');
  heading.id = `${workId}-comparison`;
  section.setAttribute('aria-labelledby', heading.id);
  const taskLine = caseElement('p', 'case-comparison-task', task);

  const table = caseElement('table', 'case-comparison-table');
  table.setAttribute('aria-label', '竞品页面结构、交互和视觉焦点动线');
  const header = table.createTHead().insertRow();
  for (const label of ['对比维度', ...competitors.map(({ name }) => name)]) {
    const cell = caseElement('th', '', label);
    cell.scope = 'col';
    header.append(cell);
  }
  const body = table.createTBody();
  for (const [label, field] of [
    ['页面结构', 'structure'],
    ['页面交互', 'interaction'],
    ['视觉焦点动线', 'focus'],
  ]) {
    const row = body.insertRow();
    const cell = caseElement('th', '', label);
    cell.scope = 'row';
    row.append(cell);
    for (const competitor of competitors) {
      row.append(caseElement('td', '', competitor[field]));
    }
  }

  const method = caseElement('p', 'case-comparison-method', '竞品观察依据公开产品页与官方教程。视觉焦点动线按页面层级判断。');
  const notes = caseElement('dl', 'case-comparison-notes');
  for (const [label, copy] of [
    ['观察差异', observation],
    ['用户假设', hypothesis],
    ['设计决策', decision],
    ['拟验证', verification],
  ]) {
    notes.append(caseElement('dt', '', label), caseElement('dd', '', copy));
  }

  section.append(heading, taskLine, table, method, notes);
  return section;
}

function casePrimaryFlow(path, screens) {
  const flow = caseElement('div', 'case-primary-flow');
  flow.setAttribute('role', 'group');
  flow.setAttribute('aria-label', '主要操作路径');
  flow.tabIndex = 0;
  flow.addEventListener('wheel', scrollCaseFlow, { passive: false });
  for (const { key, action } of path) {
    const { number, title, file, width, height } = screens.get(key);
    const step = caseElement('div', 'case-flow-step');
    const frame = caseElement('span', 'case-flow-image');
    const image = new Image(width, height);
    image.alt = '';
    image.loading = 'lazy';
    image.src = assetUrl(file);
    frame.append(image);
    const label = caseElement('span', 'case-flow-label');
    label.append(caseElement('strong', 'case-screen-number', number), document.createTextNode(title));
    step.append(frame, label);
    if (action) step.append(caseElement('p', 'case-flow-action', action));
    flow.append(step);
  }
  return flow;
}

function scrollCaseFlow(event) {
  const distance = event.deltaY;
  if (!event.cancelable || event.ctrlKey || event.shiftKey || Math.abs(distance) <= Math.abs(event.deltaX)) return;
  const flow = event.currentTarget;
  const limit = flow.scrollWidth - flow.clientWidth;
  if (limit <= 1 || (distance < 0 ? flow.scrollLeft <= 1 : flow.scrollLeft >= limit - 1)) return;

  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? flow.clientWidth : 1;
  event.preventDefault();
  event.stopPropagation();
  flow.scrollLeft += distance * unit;
}

const seekableRequests = new WeakMap();
async function loadTrack(video, needSeeking = true) {
  if (seekableRequests.has(video) && (!needSeeking || seekableRequests.get(video))) return;
  const src = video.dataset.src;
  const local = location.protocol === 'file:' || src.startsWith('data:');
  seekableRequests.set(video, needSeeking || local);
  video.preload = 'auto';
  if (!needSeeking || local) {
    video.src = src;
    return;
  }
  // A complete blob stays seekable on static hosts that don't implement HTTP Range.
  try {
    const response = await fetch(src);
    if (!response.ok) throw new Error('Film unavailable');
    video.src = URL.createObjectURL(await response.blob());
  } catch {
    video.src = src;
  }
}

function seekTrack(video, fraction, fps) {
  if (video.seeking || !Number.isFinite(video.duration) || !video.seekable.length) return;
  const lastFrame = Math.round(video.duration * fps) - 1;
  const frame = Math.round(fraction * lastFrame);
  const time = frame === 0 ? 0 : (frame + .1) / fps;
  if (Math.abs(video.currentTime - time) > .002) video.currentTime = time;
}

const caseDemoObserver = new IntersectionObserver(entries => {
  for (const { target: video, isIntersecting } of entries) {
    if (isIntersecting) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }
});

function caseDemo(demo) {
  const section = caseElement('section', 'case-demo');
  const frame = caseElement('div', 'case-demo-media');
  const video = caseElement('video');
  video.width = demo.width;
  video.height = demo.height;
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = 'none';
  video.poster = assetUrl(demo.poster);
  video.src = assetUrl(demo.file);
  video.setAttribute('aria-label', `${demo.title}交互演示`);
  if (demo.height > demo.width) frame.classList.add('case-demo-portrait');
  frame.append(video);
  caseDemoObserver.observe(video);
  const note = caseElement('div', 'case-demo-note');
  note.append(
    caseElement('h4', '', demo.title),
    caseElement('p', '', demo.copy),
  );
  section.append(frame, note);
  return section;
}

function caseScrollFilm(demo) {
  const track = caseElement('div', 'case-film-track');
  const stage = caseElement('div', 'case-film-stage');
  const frame = caseElement('div', 'case-film-frame');
  frame.dataset.caseCover = '';
  stage.style.setProperty('--film-ratio', demo.width / demo.height);
  const still = new Image(demo.width, demo.height);
  still.alt = '';
  still.src = assetUrl(demo.poster);
  const video = caseElement('video');
  video.hidden = true;
  video.muted = true;
  video.playsInline = true;
  video.dataset.src = assetUrl(demo.file);
  video.dataset.fps = demo.fps;
  video.setAttribute('aria-label', demo.title);
  frame.append(still, video);

  stage.append(frame);
  track.append(stage);
  return track;
}

function mountCaseScrollFilm(track) {
  const video = track.querySelector('video');
  const fps = Number(video.dataset.fps);
  let visible = false;
  let pending = 0;
  function render() {
    pending = 0;
    if (!visible || !theater.clientHeight) return;
    const navHeight = projectSwitch.offsetHeight;
    track.style.setProperty('--case-nav-height', navHeight + 'px');
    const bounds = track.getBoundingClientRect();
    const distance = theater.getBoundingClientRect().top + navHeight - bounds.top;
    const travel = bounds.height - (theater.clientHeight - navHeight);
    if (travel > 0) seekTrack(video, Math.min(1, Math.max(0, distance / travel)), fps);
  }
  function schedule() {
    if (visible && !pending) pending = requestAnimationFrame(render);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) loadTrack(video);
    schedule();
  }, { root: theater, rootMargin: '200px 0px' }).observe(track);
  const resize = new ResizeObserver(schedule);
  resize.observe(theater);
  resize.observe(projectSwitch);
  theater.addEventListener('scroll', schedule, { passive: true });
  video.addEventListener('loadeddata', () => { video.hidden = false; schedule(); });
  video.addEventListener('seeked', schedule);
  video.addEventListener('error', () => {
    video.hidden = true;
    const error = caseElement('p', '', '录屏加载失败');
    error.setAttribute('role', 'status');
    track.querySelector('.case-film-stage').append(error);
  }, { once: true });
}

const caseLeaderLayouts = new WeakMap();
const caseLeaderObserver = new ResizeObserver(entries => {
  const layouts = new Set(entries.map(entry => caseLeaderLayouts.get(entry.target)));
  for (const layout of layouts) layout();
});

function connectorElement(tag, className) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  if (className) element.setAttribute('class', className);
  return element;
}

function caseScreenLeaders(screen, frame, shot, note, heading, label, pin, routes) {
  const layer = connectorElement('svg', 'case-connectors');
  layer.setAttribute('aria-hidden', 'true');
  screen.append(layer);
  function addLine() {
    const path = connectorElement('path', 'case-connector-line');
    layer.append(path);
    return (x, y, bend, endX, endY) => {
      path.setAttribute('d', roundedConnectorPath([[x, y], [bend, y], [bend, endY], [endX, endY]]));
    };
  }
  function addDot() {
    const dot = connectorElement('circle');
    dot.setAttribute('r', '3');
    layer.append(dot);
    return (x, y) => {
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y);
    };
  }
  const focusLine = pin && addLine();
  const focusDot = pin && addDot();
  const routeDot = routes.length && addDot();
  const wires = routes.map(({ preview }) => {
    const arrow = connectorElement('path', 'case-connector-arrow');
    layer.append(arrow);
    return { line: addLine(), arrow, preview };
  });

  function positionLeaders() {
    if (!screen.offsetWidth) return;
    const shotX = frame.offsetLeft + shot.offsetLeft + frame.clientLeft;
    const shotY = frame.offsetTop + shot.offsetTop + frame.clientTop;
    const frameRight = frame.offsetLeft + frame.offsetWidth;
    const stacked = note.offsetLeft <= frame.offsetLeft;
    const headingCenter = heading.offsetTop + Math.min(heading.offsetHeight, 38) / 2;
    const noteTop = note.offsetTop;
    const contentTop = Math.min(frame.offsetTop, noteTop);
    const contentBottom = Math.max(frame.offsetTop + frame.offsetHeight, noteTop + note.offsetHeight);
    const pinY = shotY + shot.offsetHeight * (pin?.[1] ?? 50) / 100;
    const alignedTop = stacked || !pin ? noteTop
      : Math.max(contentTop, Math.min(pinY - headingCenter, contentBottom - note.offsetHeight));
    note.style.setProperty('--case-note-shift', `${alignedTop - noteTop}px`);

    if (focusLine) {
      const pinX = shotX + shot.offsetWidth * pin[0] / 100;
      const bend = stacked ? frameRight + 5 : (frameRight + note.offsetLeft) / 2;
      const endX = stacked ? Math.min(bend - 5, label.offsetLeft + label.offsetWidth + 9) : note.offsetLeft - 10;
      const endY = stacked ? noteTop + label.offsetTop + label.offsetHeight / 2 : alignedTop + headingCenter;
      focusLine(pinX, pinY, bend, endX, endY);
      focusDot(pinX, pinY);
    }

    if (!wires.length) return;
    const routeBend = stacked ? frameRight + 10 : frameRight + (note.offsetLeft - frameRight) * .7;
    const sourceX = shotX + shot.offsetWidth;
    const last = wires.at(-1).preview;
    const originY = alignedTop + last.offsetTop + last.offsetHeight / 2;
    const sourceY = Math.min(shotY + shot.offsetHeight - 10, Math.max(shotY + 10, originY));
    routeDot(sourceX, sourceY);
    for (const { line, arrow, preview } of wires) {
      const targetX = note.offsetLeft + preview.offsetLeft + (stacked ? preview.offsetWidth + 6 : -6);
      const targetY = alignedTop + preview.offsetTop + preview.offsetHeight / 2;
      line(sourceX, sourceY, routeBend, targetX, targetY);
      const tailX = targetX + (stacked ? 4 : -4);
      arrow.setAttribute('d', `M${tailX} ${targetY - 4} L${targetX} ${targetY} L${tailX} ${targetY + 4}`);
    }
  }

  for (const element of [screen, note, shot]) {
    caseLeaderLayouts.set(element, positionLeaders);
    caseLeaderObserver.observe(element);
  }
}

function caseRoutePreview(target, action) {
  const card = caseElement('li', 'case-screen-next');
  const preview = caseElement('span', 'case-route-image');
  const image = new Image(target.width, target.height);
  image.alt = '';
  image.loading = 'lazy';
  image.decoding = 'async';
  image.src = assetUrl(target.file);
  preview.append(image);
  const caption = caseElement('div', 'case-route-caption');
  const label = caseElement('span', 'case-route-label');
  label.append(caseElement('span', 'case-screen-number', target.number), document.createTextNode(target.title));
  caption.append(label, caseElement('p', 'case-route-action', action));
  card.append(preview, caption);
  return { card, preview };
}

function caseEvidence(work) {
  const section = caseElement('section', 'case-evidence');
  const title = caseElement('h3', '', '界面与跳转');
  title.id = `${work.id}-screen-flow`;
  section.setAttribute('aria-labelledby', title.id);
  const screens = new Map(work.visuals.map((visual, index) => {
    const screen = caseElement('figure', 'case-screen');
    screen.id = `${work.id}-screen-${visual.key}`;
    return [visual.key, { ...visual, screen, number: String(index + 1).padStart(2, '0') }];
  }));
  const header = caseElement('div', 'case-evidence-header');
  const hint = caseElement('span', 'case-flow-hint', '滚轮横向浏览');
  const touchHint = caseElement('span', 'case-flow-touch-hint', '左右滑动');
  header.append(title, hint, touchHint);
  section.append(header, casePrimaryFlow(work.primaryPath, screens));
  if (work.demo) section.append(caseDemo(work.demo));

  for (const { key, file, title, focus, width, height, pin, kind, end, next = [] } of work.visuals) {
    const { screen, number } = screens.get(key);
    const heading = caseElement('h4', '', title);
    heading.id = `${screen.id}-title`;
    screen.setAttribute('aria-labelledby', heading.id);
    const frame = caseElement('div', 'case-image-frame');
    const shot = caseElement('div', 'case-screen-shot');
    shot.classList.toggle('case-screen-phone', width <= 430 && height > width * 1.45);
    const image = new Image(width, height);
    image.alt = `${title}的设计稿`;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = assetUrl(file);
    shot.append(image);
    frame.append(shot);

    const note = caseElement('figcaption', 'case-screen-note');
    const label = caseElement('div', 'case-screen-label');
    label.append(caseElement('span', 'case-screen-number', number));
    if (kind) label.append(caseElement('span', 'case-screen-kind', kind));
    note.append(label, heading, caseElement('p', 'case-screen-focus', focus));
    if (end) note.append(caseElement('p', 'case-screen-end', end));
    const routes = next.map(({ action, to }) => caseRoutePreview(screens.get(to), action));
    if (routes.length) {
      const paths = caseElement('ul', 'case-screen-paths');
      paths.setAttribute('aria-label', '下一页');
      paths.append(...routes.map(({ card }) => card));
      note.append(paths);
    }
    screen.append(frame, note);
    if (pin || routes.length) caseScreenLeaders(screen, frame, shot, note, heading, label, pin, routes);
    section.append(screen);
  }
  return section;
}
function caseArticle(work) {
  const article = caseElement('article', 'case-study');
  const title = caseElement('h2', 'case-headline');
  title.id = `${work.id}-title`;
  article.id = work.id;
  article.dataset.caseTheme = work.theme;
  article.setAttribute('aria-labelledby', title.id);

  if (work.reader?.layout === 'scroll-video') {
    article.classList.add('case-study--film');
    title.className = 'sr';
    title.textContent = work.demo.title;
    article.append(title, caseScrollFilm(work.demo));
    return article;
  }

  if (work.detailMarkup) {
    const template = document.createElement('template');
    template.innerHTML = work.detailMarkup;
    if (window.playroomAssets) {
      for (const image of template.content.querySelectorAll('img[srcset*="w,"]')) image.removeAttribute('srcset');
    }
    for (const attribute of ['src', 'srcset', 'poster']) {
      for (const media of template.content.querySelectorAll(`[${attribute}]`)) {
        media.setAttribute(attribute, assetUrl(media.getAttribute(attribute)));
      }
    }
    const content = template.content.firstElementChild;
    content.firstElementChild.dataset.caseCover = '';
    article.classList.add('case-study--' + content.classList[0]);
    article.setAttribute('aria-labelledby', content.getAttribute('aria-labelledby'));
    article.append(content);
    if (work.reader?.evidence) {
      article.classList.add('case-study--standard');
      article.append(caseEvidence(work));
    }
    return article;
  }

  const comparison = work.comparison && caseComparison(work.id, work.comparison);

  if (work.detailImages?.length) {
    article.classList.add('case-study-illustrated');
    title.className = 'sr';
    title.textContent = work.headline;
    const [coverImage, ...sectionImages] = work.detailImages.map(({ file, width, height, alt }) => {
      const image = new Image(width, height);
      image.className = 'case-detail-image';
      image.alt = alt;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.src = assetUrl(file);
      return image;
    });
    const firstSection = caseElement('div');
    coverImage.dataset.caseCover = '';
    firstSection.append(title, coverImage);
    article.append(firstSection);
    if (comparison) article.append(comparison);
    article.append(...sectionImages);
    return article;
  }

  for (const { segment, index, isWordLike } of wordSegments.segment(work.headline)) {
    if (index && isWordLike) title.append(document.createElement('wbr'));
    title.append(segment);
  }
  article.classList.add('case-study--standard');
  const { cover: showCover = true, evidence: showEvidence = true, closing: showClosing = true } = work.reader ?? {};
  const hero = caseElement('div', 'case-hero');
  hero.dataset.caseCover = '';
  if (showCover) {
    const cover = new Image(1200, 740);
    cover.className = 'case-cover';
    cover.alt = '';
    cover.loading = 'lazy';
    cover.src = assetUrl(work.readerImage ?? work.cover);
    cover.onerror = () => cover.classList.add('case-cover-unavailable');
    hero.append(cover);
  }
  const heroCopy = caseElement('div', 'case-hero-copy');
  heroCopy.append(caseElement('p', 'case-kicker', workName(work)), title, caseElement('p', 'case-intro', work.intro));
  hero.append(heroCopy);

  const lead = caseElement('div', 'case-lead');
  lead.append(caseElement('p', 'case-scope', work.role), ...work.sections.slice(0, 1).map(caseSection));
  if (comparison) lead.append(comparison);
  lead.append(...work.sections.slice(1, 2).map(caseSection));
  article.append(hero, lead);
  if (showEvidence) article.append(caseEvidence(work));
  if (showClosing) {
    const closing = caseElement('div', 'case-closing');
    closing.append(...work.sections.slice(2).map(caseSection), caseElement('p', 'case-takeaway', work.takeaway));
    article.append(closing);
  }
  return article;
}
function prepareReader() {
  if (reader.childElementCount) return;
  works.forEach((work, index) => {
    const article = caseArticle(work);
    const next = works[index + 1];
    if (!next || readerProjectName(next) !== readerProjectName(work)) {
      const notice = caseElement('p', 'case-next-notice');
      notice.append(caseElement('span', '', '即将进入下一个项目'));
      const urls = work.liveUrls ?? (work.liveUrl ? [work.liveUrl] : []);
      if (urls.length) {
        const address = caseElement('span', 'case-live-address', '线上地址：');
        for (const url of urls) {
          const link = caseElement('a', '', url);
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener';
          address.append(link);
        }
        notice.append(address);
      }
      article.append(notice);
    }
    reader.append(article);
    if (work.reader?.layout === 'scroll-video') mountCaseScrollFilm(article.querySelector('.case-film-track'));
  });
  mountChanjingSteps(reader);
  mountChanjingResult(reader);
  mountShowcaseWalls(reader);
  mountChanjingCommunity(reader);
  mountChanjingPpt(reader);
}
function jumpToRecap(index) {
  theater.scrollTop = reader.children[index].offsetTop;
  syncReaderSelection();
}
function syncReaderSelection() {
  if (phase !== 'viewing') return;
  const midpoint = theater.scrollTop + theater.clientHeight / 2;
  const index = Array.from(reader.children).findLastIndex(section => section.offsetTop <= midpoint);
  const button = cartridgeButtons[index];
  if (!button || button === selected) return;
  selectWork(works[index], button);
  buildTracks();
  announce(`正在查看${workName(works[index])}`);
}
let previousChapterScrollTop = theater.scrollTop;
theater.addEventListener('scroll', () => {
  const movingForward = theater.scrollTop > previousChapterScrollTop;
  previousChapterScrollTop = theater.scrollTop;
  if (phase !== 'viewing') return;
  const aiTop = aiPage.offsetTop;
  const lastScreenEnd = aiTop - theater.clientHeight;
  if (movingForward && !aiPage.hidden && !aiGallery.isTransitioning() && !document.body.hasAttribute('data-reading-ai')
      && !aiAnchors.has(location.hash) && theater.scrollTop > lastScreenEnd + 4) {
    if (theater.scrollTop < aiTop - 1) aiGallery.scrollToScreen(aiTop);
  }
  updateReadingChapter();
  if (!document.body.hasAttribute('data-reading-ai')) syncReaderSelection();
}, { passive: true });
let coverRequest = 0;
function updateScreen(work) {
  const request = ++coverRequest;
  const url = coverUrl(work);
  crtScreen.style.removeProperty('--screen-art');
  function setState(state, label) {
    crtGlass.dataset.cover = state;
    renderBootPercent();
    crtGlass.setAttribute('aria-label', `${work.title}，${label}`);
  }
  setState('loading', '封面加载中');
  const image = new Image();
  image.onload = () => {
    if (request !== coverRequest) return;
    crtScreen.style.setProperty('--screen-art', `url("${image.src}")`);
    crtCover.style.setProperty('--screen-art-ratio', image.naturalWidth / image.naturalHeight);
    setState('ready', '项目封面');
  };
  image.onerror = () => {
    if (request !== coverRequest) return;
    setState('unavailable', '封面加载失败');
  };
  image.src = url;
}
function selectWork(work, button) {
  if (selected) selected.disabled = false;
  selectedArt?.removeAttribute('style');
  selected = button;
  selectedArt = button?.querySelector('.cart-art');
  if (selectedArt) {
    // Keep the takeoff position when the shelf loses hover or focus.
    selectedArt.style.translate = getComputedStyle(selectedArt).translate;
    selectedArt.style.visibility = 'hidden';
    button.disabled = true;
  }
  const frontAsset = assetUrl(work.front ?? work.cover);
  flight.firstElementChild.src = selectedArt?.src ?? frontAsset;
  for (const image of [byId('flightFront'), byId('mountedCart')]) {
    image.src = frontAsset;
    image.toggleAttribute('data-preview', !button);
  }
  byId('screenTitle').textContent = work.title;
  byId('screenType').textContent = work.group ?? '';
  crtScreen.setAttribute('aria-label', `查看作品：${workName(work)}`);
  updateScreen(work);
  const currentProject = readerProjectName(work);
  for (const [name, mini] of readerButtons) {
    mini.setAttribute('aria-pressed', String(name === currentProject));
  }
}
function setDirectoryTakeoff(takeoff) {
  if (!directoryTakeoff && !takeoff) return;
  directoryTakeoff = takeoff;
  flight.toggleAttribute('data-directory-takeoff', Boolean(takeoff));
  flightDirectoryCard.hidden = !takeoff;
  flightDirectoryCard.classList.toggle('directory-card-print', Boolean(takeoff?.printed));
  flightDirectoryCard.replaceChildren(...(takeoff?.art ?? []));
}
async function insert(work, button, { takeoff, onOpen } = {}) {
  const replacing = phase === 'inserting' || (phase === 'ready' && target === 0);
  if ((phase !== 'shelf' && !replacing) || button?.disabled || shelf.inert || wallShelf.inert) return;
  const id = ++session;
  const mounted = byId('mountedCart');
  if (replacing) {
    setPhase('inserting');
    mounted.hidden = true;
    crtScreen.classList.remove('lit');
    flight.hidden = reduced.matches;
    announce(`正在更换为${workName(work)}`);
    await runCartridge(0, id, Math.min(cartridgeTime, 280));
    if (id !== session) return;
  }
  cartridgeTime = 0;
  setDirectoryTakeoff(takeoff);
  selectWork(work, button);
  if (button) alignShelfCard(button);
  flight.hidden = reduced.matches;
  setPhase('inserting');
  announce(`正在插入${workName(work)}`);
  buildTracks();
  await runCartridge(totalMs, id);
  if (id !== session) return;
  mounted.hidden = false;
  flight.hidden = true;
  renderBootPercent();
  if (!reduced.matches && crtGlass.dataset.cover !== 'unavailable') {
    await new Promise(resolve => setTimeout(resolve, 120));
    if (id !== session) return;
  }
  crtScreen.classList.add('lit');
  setDirectoryTakeoff(null);
  if (onOpen) {
    setPhase('previewing');
    onOpen();
  } else {
    setPhase('ready');
    zoom(1);
  }
}
function buildTracks() {
  for (const motion of motions) motion.cancel();
  motions.clear();
  const front = byId('flightFront');
  const bounds = directoryTakeoff?.bounds ?? selectedArt?.getBoundingClientRect();
  if (!bounds) return;
  const back = directoryTakeoff ? flightDirectoryCard : flight.firstElementChild;
  const startingRoll = directoryTakeoff?.roll ?? 0;
  const backOpacity = directoryTakeoff?.opacity ?? 1;
  const socket = byId('slot');
  const slot = socket.getBoundingClientRect();
  Object.assign(flight.style, { left: `${bounds.left}px`, top: `${bounds.top}px`, width: `${bounds.width}px`, height: `${bounds.height}px` });
  const socketStyle = getComputedStyle(socket);
  const widthFraction = parseFloat(socketStyle.getPropertyValue('--case-width')) / 100;
  const seatedPercent = parseFloat(socketStyle.getPropertyValue('--seated-edge'));
  const dx = slot.x + slot.width / 2 - bounds.x - bounds.width / 2;
  const scale = slot.width * widthFraction / bounds.width;
  const dy = slot.y + slot.height / 2 - (bounds.y + bounds.height / 2) - bounds.height * scale / 2;
  const move = (x, y, size, yaw = 0, roll = 0) =>
    `perspective(900px) translate(${x}px, ${y}px) scale(${size}) rotateY(${yaw}deg) rotate(${roll}deg)`;
  const takeoff = { transform: move(0, 0, 1, 0, startingRoll), clipPath: 'inset(0)', offset: 0 };
  const atSlot = { transform: move(dx, dy, scale), clipPath: 'inset(0)', offset: 1 };
  const previewX = innerWidth * .51 - (bounds.x + bounds.width / 2);
  const previewY = innerHeight * .42 - (bounds.y + bounds.height / 2);
  const previewScale = Math.min(innerWidth * .56, 330) / bounds.width;
  const faceCamera = move(previewX, previewY, previewScale);
  track(roomShade, [
    { opacity: 0 }, { opacity: .64, offset: .45 }, { opacity: .64, offset: .65 }, { opacity: 0 },
  ], flightMs, 'linear');
  track(front, [{ opacity: 0 }, { opacity: 0, offset: .31 }, { opacity: 1, offset: .38 }, { opacity: 1 }], flightMs, 'linear');
  track(back, [{ opacity: backOpacity }, { opacity: 1, offset: .31 }, { opacity: 0, offset: .38 }, { opacity: 0 }], flightMs, 'linear');
  track(flight, [
    { ...takeoff, easing: 'ease-out' },
    { transform: move(0, -19, 1, 0, startingRoll * .65), clipPath: 'inset(0)', offset: .17, easing: 'ease-in' },
    { transform: move(previewX * .72, previewY * .86, previewScale * .85, -68, -4), offset: .34, easing: 'ease-out' },
    { transform: faceCamera, offset: .48 },
    { transform: faceCamera, offset: .63, easing: 'cubic-bezier(.45, 0, .65, 1)' },
    atSlot,
  ], flightMs, 'linear');
  track(flight,[
    { transform:move(dx,dy,scale), clipPath:'inset(0 0 0% 0)' },
    { transform:move(dx,dy+bounds.height*scale*seatedPercent/100,scale),clipPath:`inset(0 0 ${seatedPercent}% 0)` }
  ], seatMs, 'ease-in-out', flightMs);
}
const recapEntryMs = 390;
const interpolate = (from, to, amount) => from + (to - from) * amount;
function recapEase(value, start, end) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}
let recapEntry;
function currentCoverSurface() {
  return crtGlass.dataset.cover === 'ready' ? crtCover : crtGlass;
}
function measureRecapEntry() {
  theater.hidden = false;
  theater.inert = true;
  theater.dataset.recapEntry = 'fade';
  prepareReader();
  const index = cartridgeButtons.indexOf(selected);
  jumpToRecap(index);
  const article = reader.children[index];
  const cover = article.querySelector('[data-case-cover]');
  const image = cover?.matches('img') ? cover : cover?.querySelector('img[loading="lazy"]');
  if (image) image.loading = 'eager';
  const surface = currentCoverSurface();
  const source = surface.getBoundingClientRect();
  const landing = cover?.getBoundingClientRect();
  recapEntry = {};
  if (reduced.matches || !landing || !source.width || !source.height ||
      source.width > landing.width || source.height > landing.height ||
      source.bottom <= theater.getBoundingClientRect().top || source.top >= innerHeight) return;

  const surfaceStyle = getComputedStyle(surface);
  const radii = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(corner => {
    const [horizontal, vertical = horizontal] = surfaceStyle[`border${corner}Radius`].split(' ');
    const pixels = (value, size) => parseFloat(value) * (value.endsWith('%') ? size / 100 : 1);
    return [pixels(horizontal, source.width), pixels(vertical, source.height)];
  });
  cover.classList.add('recap-entry-cover');
  theater.dataset.recapEntry = 'cover';
  recapEntry = { cover, source, landing, radii };
}
function paintRecapEntry() {
  if (!recapEntry) measureRecapEntry();
  const { cover, source, landing, radii } = recapEntry;
  const reveal = cover ? recapEase(progress, .46, .98) : recapEase(progress, 0, 1);
  const surroundings = `${reveal * 100}%`;
  crtScreen.style.setProperty('--screen-label', 1 - recapEase(progress, 0, .3));
  if (!cover) {
    theater.style.opacity = reveal;
    return;
  }

  // Keep the cover at its native aspect ratio while its visible edges expand to the reader.
  const amount = recapEase(progress, .10, .90);
  const width = interpolate(source.width, landing.width, amount);
  const height = interpolate(source.height, landing.height, amount);
  const scale = Math.max(width / landing.width, height / landing.height);
  const clipX = Math.max(0, (landing.width - width / scale) / 2);
  const clipY = Math.max(0, (landing.height - height / scale) / 2);
  const x = interpolate(source.left, landing.left, amount) - landing.left - clipX * scale;
  const y = interpolate(source.top, landing.top, amount) - landing.top - clipY * scale;
  const rounding = (1 - amount) / scale;
  const horizontal = radii.map(([value]) => `${value * rounding}px`).join(' ');
  const vertical = radii.map(([, value]) => `${value * rounding}px`).join(' ');
  cover.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  cover.style.clipPath = `inset(${clipY}px ${clipX}px round ${horizontal} / ${vertical})`;
  cover.style.opacity = recapEase(progress, 0, .24);
  theater.style.setProperty('--recap-surroundings', surroundings);
}
function clearRecapEntry() {
  const cover = recapEntry?.cover;
  if (cover) {
    cover.classList.remove('recap-entry-cover');
    for (const property of ['transform', 'clip-path', 'opacity']) cover.style.removeProperty(property);
  }
  recapEntry = null;
  theater.removeAttribute('data-recap-entry');
  theater.style.removeProperty('--recap-surroundings');
  theater.style.removeProperty('opacity');
  crtScreen.style.removeProperty('--screen-label');
  theater.inert = false;
}
function refreshRecapEntry() {
  if (!recapEntry) return;
  clearRecapEntry();
  paintRecapEntry();
}
function updateRecapProgress() {
  syncShelfControls();
  if (progress === 0) {
    theater.hidden = true;
    clearRecapEntry();
  } else if (progress === 1) {
    prepareReader();
    clearRecapEntry();
    setPhase('viewing');
    theater.hidden = false;
    aiPage.hidden = false;
    const index = cartridgeButtons.indexOf(selected);
    announce(`正在查看${workName(works[index])}`);
    jumpToRecap(index);
    if (pages.inert) theater.inert = true;
    else reader.focus({ preventScroll: true });
    renderStory();
  } else {
    paintRecapEntry();
  }
}
function zoom(next) {
  if (phase !== 'ready') return;
  target = Math.min(1, Math.max(0, next));
  cancelAnimationFrame(animationFrame);
  const from = progress;
  const start = performance.now();
  const duration = recapEntryMs * Math.abs(target - from);
  function tick(now) {
    const elapsed = reduced.matches || !duration ? 1 : Math.min(1, Math.max(0, (now - start) / duration));
    progress = elapsed === 1 ? target : interpolate(from, target, elapsed);
    updateRecapProgress();
    if (elapsed < 1) animationFrame = requestAnimationFrame(tick);
  }
  animationFrame = requestAnimationFrame(tick);
}
// Fade the native reader over a stationary room, keeping its scroll position intact.
let readerFade;
async function leaveReader() {
  aiGallery.cancelTransition();
  setPhase('leaving-reader');
  hidePreview();
  theater.inert = true;
  progress = target = 0;
  if (!reduced.matches) {
    readerFade = theater.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'both' });
    try { await readerFade.finished; } catch { return false; }
    readerFade.cancel();
    readerFade = null;
  }
  theater.hidden = true;
  aiPage.hidden = true;
  clearRecapEntry();
  return true;
}
async function reset() {
  if (phase === 'shelf' || phase === 'returning' || phase === 'leaving-reader') return;
  if (directoryTakeoff || !selected) {
    closeRecap();
    if (projectDirectory.indexForHash(location.hash) !== -1) {
      syncSection({ directoryFromComputer: true });
    } else {
      history.replaceState(null, '', '#projects');
      shelf.focus({ preventScroll: true });
    }
    return;
  }
  if (phase === 'viewing' && !(await leaveReader())) return;
  const id = ++session;
  const zoomFrom = progress;
  hidePreview();
  setPhase('returning');
  cancelAnimationFrame(animationFrame);
  if (recapEntry) {
    await tween(recapEntryMs * zoomFrom, t => {
      if (id !== session) return;
      progress = interpolate(zoomFrom, 0, t);
      paintRecapEntry();
    });
  }
  if (id !== session) return;
  theater.hidden = true;
  clearRecapEntry();
  crtScreen.classList.remove('lit');
  flight.hidden = reduced.matches;
  byId('mountedCart').hidden = true;
  alignShelfCard(selected);
  selectedArt.style.removeProperty('translate');
  buildTracks();
  await runCartridge(0, id);
  if (id !== session) return;
  closeRecap();
  if (location.hash === '#recap-end' || location.hash === '#ai-motion' || location.hash.startsWith('#recap/')) {
    history.replaceState(null, '', '#projects');
  }
  selected.focus({ preventScroll: true });
  announce('已退出复盘');
}
function closeRecap() {
  aiGallery.cancelTransition();
  ++session;
  ++coverRequest;
  cancelAnimationFrame(animationFrame);
  readerFade?.cancel();
  readerFade = null;
  clearRecapEntry();
  theater.scrollTop = 0;
  aiPage.hidden = true;
  aiMotionNotes.hidden = true;
  document.body.removeAttribute('data-reading-ai');
  siteHeader.classList.remove('over-ai');
  for (const motion of motions) motion.cancel();
  motions.clear();
  crtScreen.classList.remove('lit');
  byId('mountedCart').hidden = true;
  delete crtGlass.dataset.cover;
  crtScreen.style.removeProperty('--screen-art');
  bootProgress.textContent = '';
  crtGlass.setAttribute('aria-label', '电脑待机');
  progress = target = 0;
  flight.hidden = theater.hidden = true;
  setDirectoryTakeoff(null);
  setPhase('shelf');
  shelf.inert = false;
  if (selected) {
    selected.disabled = false;
    selectedArt.removeAttribute('style');
    alignShelfCard(selected);
  }
  renderStory();
}
crtScreen.onclick = () => zoom(1);
const pages = byId('pages');
const intro = byId('intro');
const aiPage = byId('ai');
const aiSectionLinks = [...aiPage.querySelectorAll('.ai-section-nav a')];
const aiWorkflowSection = byId('ai-prototype');
const aiMotionNotes = byId('ai-motion-notes');
const lines = [...intro.querySelectorAll('.story-line')];
intro.style.setProperty('--beats', lines.length);
const siteHeader = byId('site-header');
let currentLine = -1;
let displayedStoryLine = lines[0];
let storyFade = null;

const resumeDialog = byId('resume-dialog');
const resumeSheet = byId('resume-sheet');
const aiPreview = byId('ai-preview');
const directoryPreview = byId('directory-preview');
const workflowAccess = byId('wf-access-dialog');
const readerModalIsOpen = () => resumeSheet.open || resumeDialog.open || aiPreview.open || directoryPreview.open || !!document.querySelector('.jogg-preview[open]') || workflowAccess?.open;
let autoplay = !reduced.matches;
const doorStory = createRadioDoor({ pages, intro, shelf, reduced, lines,
  canAdvance: () => autoplay && !resumeSheet.open && !resumeDialog.open && !document.hidden && !pages.inert && phase === 'shelf',
  onArrive: () => {
    history.replaceState(null, '', '#projects');
    shelf.focus({ preventScroll: true });
    renderStory();
  }
});

const storyNext = byId('story-next');
const syncStoryKeyring = createStoryKeyring(storyNext);
const mobileLayout = matchMedia('(max-width: 760px)');
storyNext.addEventListener('click', () => {
  if (mobileLayout.matches) {
    if (!intro.hasAttribute('data-exiting')) goToSection('#projects');
  } else {
    doorStory.next(currentLine);
  }
});

function setAutoplay(enabled) {
  autoplay = enabled;
  intro.querySelector('.story-copy').setAttribute('aria-live', enabled ? 'off' : 'polite');
  doorStory.wake();
}
reduced.addEventListener('change', () => setAutoplay(!reduced.matches));
document.addEventListener('visibilitychange', doorStory.wake);

// Keep an intact reading copy for assistive technology; stagger only the visible glyphs.
const trailingPunctuation = /^(?![\p{Ps}\p{Pi}])\p{P}$/u;
for (const line of lines) {
  const plain = document.createElement('span');
  plain.className = 'sr';
  plain.textContent = line.textContent;
  const visible = document.createElement('span');
  visible.setAttribute('aria-hidden', 'true');
  let order = 0;
  let word = null;
  const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const formatting = node.parentElement === line ? null : node.parentElement;
    for (const token of node.textContent.match(/(?:[A-Za-z0-9/]+)|\s+|./gu) || []) {
      if (token.trim() === '') {
        visible.append(token);
        word = null;
        continue;
      }
      // Keep punctuation with the preceding word, even across an emphasis boundary.
      if (!word || !trailingPunctuation.test(token)) {
        word = document.createElement('span');
        word.className = 'story-word';
        visible.append(word);
      }
      const destination = formatting ? word.appendChild(formatting.cloneNode(false)) : word;
      for (const char of token) {
        const glyph = document.createElement('span');
        glyph.className = 'story-char';
      glyph.style.setProperty('--delay', `${order++ * 12}ms`);
        glyph.textContent = char;
        destination.append(glyph);
      }
    }
  }
  line.replaceChildren(plain, visible);
}
function showStoryLine(index, animate) {
  const next = lines[index];
  if (!animate) {
    storyFade?.cancel();
    storyFade = null;
    if (displayedStoryLine === next) return;
    displayedStoryLine.hidden = true;
    next.hidden = false;
    displayedStoryLine = next;
    return;
  }
  if (displayedStoryLine === next || storyFade) return;
  const fade = displayedStoryLine.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 105, easing: 'ease-in-out', fill: 'forwards',
  });
  storyFade = fade;
  fade.onfinish = () => {
    if (storyFade !== fade) return;
    showStoryLine(currentLine, false);
    doorStory.render(currentLine);
  };
}
function renderStory() {
  const travel = Math.max(1, intro.offsetHeight - pages.clientHeight);
  const next = Math.min(lines.length - 1, Math.max(0, Math.floor(pages.scrollTop / travel * lines.length)));
  const readingCases = phase === 'viewing' || phase === 'leaving-reader';
  const onShelf = readingCases || pages.scrollTop >= shelf.offsetTop - siteHeader.offsetHeight / 2;
  wallShelf.inert = !onShelf || intro.hasAttribute('data-exiting');
  const inAI = document.body.hasAttribute('data-reading-ai');
  siteHeader.classList.toggle('over-shelf', onShelf || inAI);
  for (const [button, active] of [[byId('nav-about'), !inAI && !onShelf], [navProjects, !inAI && onShelf], [byId('nav-ai'), inAI]]) {
    if (active) button.setAttribute('aria-current', 'location');
    else button.removeAttribute('aria-current');
  }
  const fadeCopy = !reduced.matches && !onShelf && !inAI
    && !document.body.dataset.radioReturn && !intro.hasAttribute('data-exiting');
  if (next !== currentLine || (storyFade && !fadeCopy)) showStoryLine(next, fadeCopy && currentLine >= 0);
  syncStoryKeyring(next, phase === 'shelf' && !onShelf && !inAI);
  doorStory.render(next);
  doorStory.wake();
  currentLine = next;
}
pages.addEventListener('scroll', renderStory, { passive: true });
window.addEventListener('resize', () => {
  if (location.hash === '#projects' || intro.hasAttribute('data-exiting')) pages.scrollTop = shelf.offsetTop;
  renderStory();
});
renderStory();
setAutoplay(autoplay);
const shelfIsOpen = () => pages.scrollTop >= shelf.offsetTop - 1;
const shelfCanScroll = () => stage.scrollHeight > stage.clientHeight + 1;
function alignShelfCard(card) {
  if (!shelfCanScroll()) return;
  const viewport = stage.getBoundingClientRect();
  const bounds = card.getBoundingClientRect();
  const top = viewport.top + siteHeader.offsetHeight;
  if (bounds.top < top + 12) stage.scrollTop += bounds.top - top - 12;
  else if (bounds.bottom > viewport.bottom - 12) stage.scrollTop += bounds.bottom - viewport.bottom + 12;
}
const siteModeSwitch = byId('nav-ai-mode');
const siteModeTip = byId('nav-mode-tip');
const siteModeHelp = siteModeSwitch.getAttribute('aria-describedby');
let modeTipTimer;
function hideModeTip() {
  clearTimeout(modeTipTimer);
  siteModeTip.hidden = true;
  siteModeSwitch.setAttribute('aria-describedby', siteModeHelp);
}
function applySiteMode(mode) {
  document.documentElement.dataset.siteMode = mode;
  siteModeSwitch.setAttribute('aria-checked', String(mode === 'overtime'));
  syncThemeColor();
}
applySiteMode(document.documentElement.dataset.siteMode);
function toggleSiteMode(event) {
  const next = document.documentElement.dataset.siteMode === 'overtime' ? 'work' : 'overtime';
  applySiteMode(next);
  hideModeTip();
  const status = next === 'work' ? '上班中 · 白天模式' : '下班了 · 夜间模式';
  if (event.currentTarget === siteModeSwitch) {
    siteModeTip.textContent = status;
    siteModeTip.hidden = false;
    siteModeSwitch.setAttribute('aria-describedby', siteModeHelp + ' ' + siteModeTip.id);
    modeTipTimer = setTimeout(hideModeTip, 2000);
  } else {
    announce(status);
  }
  try { localStorage.setItem(siteModeKey, next); } catch {}
}
siteModeSwitch.addEventListener('click', toggleSiteMode);
byId('lanyard').addEventListener('playroom:mode-pull', toggleSiteMode);
siteModeSwitch.addEventListener('blur', hideModeTip);
siteModeSwitch.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !siteModeTip.hidden) {
    hideModeTip();
    event.stopPropagation();
  }
});

const aiShowcase = byId('ai-showcase');
const aiGallery = createAiGallery({
  showcase: aiShowcase, preview: aiPreview, theater, reduced,
});

const inviteFinale = byId('contact');
const cinema = byId('cinema');
let activeContact = null;
aiPreview.addEventListener('beforetoggle', event => {
  if (event.newState === 'open') activeContact?.close();
});
function bindContactCard(trigger, onActivate) {
  const dialog = byId(trigger.getAttribute('aria-controls'));
  const anchor = trigger.parentElement;
  const content = byId('interview-contact-content').content.cloneNode(true);
  const phone = content.querySelector('.finale-contact-phone');
  const copyButton = content.querySelector('.finale-contact-copy');
  const copyLabel = copyButton.textContent;
  content.querySelector('h3').id = dialog.getAttribute('aria-labelledby');
  const surface = dialog.querySelector('.interview-contact-card') || dialog;
  surface.append(content);
  let pinned = false, leaveTimer;
  let entryTimer;
  let copyAttempt = 0;

  function open() {
    clearTimeout(leaveTimer);
    if (!dialog.open) {
      clearTimeout(entryTimer);
      activeContact?.close();
      window.PlayroomBadge?.close();
      hideModeTip();
      pinned = false;
      copyAttempt++;
      copyButton.textContent = copyLabel;
      activeContact = dialog;
      // A hover preview must leave keyboard focus on the current control.
      dialog.open = true;
      trigger.setAttribute('aria-expanded', 'true');
      if (dialog === resumeDialog) doorStory.wake();
    }
  }
  function dismiss(restoreFocus = false) {
    clearTimeout(leaveTimer);
    if (!dialog.open) return;
    if (restoreFocus && dialog.contains(document.activeElement)) trigger.focus({ preventScroll: true });
    dialog.close();
  }
  function pin() {
    open();
    pinned = true;
  }
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    clearTimeout(entryTimer);
    if (activeContact === dialog) activeContact = null;
    trigger.setAttribute('aria-expanded', 'false');
    if (dialog === resumeDialog) doorStory.wake();
  });
  function togglePinned() {
    if (dialog.open && pinned) { dismiss(); return; }
    pin();
  }
  trigger.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') open(); });
  trigger.addEventListener('focus', () => { if (trigger.matches(':focus-visible')) open(); });
  trigger.addEventListener('click', onActivate ?? togglePinned);
  anchor.addEventListener('pointerenter', () => clearTimeout(leaveTimer));
  anchor.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch' || pinned || anchor.querySelector(':focus-visible')) return;
    leaveTimer = setTimeout(dismiss, 180);
  });
  anchor.addEventListener('focusout', event => {
    if (event.relatedTarget && !anchor.contains(event.relatedTarget)) dismiss();
  });
  copyButton.addEventListener('click', async () => {
    const attempt = ++copyAttempt;
    let copied = false;
    try {
      await navigator.clipboard.writeText(phone.textContent.trim());
      copied = true;
    } catch {
      // Some browsers only allow copying the current selection.
    }
    if (!dialog.open || attempt !== copyAttempt) return;
    if (!copied) {
      const selection = window.getSelection();
      selection.selectAllChildren(phone);
      try {
        copied = document.execCommand('copy');
      } catch {
        // Keep the number selected for manual copying.
      }
      if (copied) selection.removeAllRanges();
    }
    copyButton.textContent = copied ? '已复制' : '请手动复制';
    announce(copied ? '联系电话已复制' : '已选中联系电话，请手动复制');
  });
  document.addEventListener('pointerdown', event => {
    if (dialog.open && !anchor.contains(event.target)) dismiss();
  }, true);
  document.addEventListener('keydown', event => {
    if (!dialog.open || event.key !== 'Escape') return;
    event.preventDefault();
    dismiss(true);
  });
  return function previewOnEntry() {
    if (dialog.open) return;
    pin();
    entryTimer = setTimeout(() => dismiss(true), 2000);
  };
}
bindContactCard(byId('nav-resume'), event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  goToSection(event.currentTarget.hash, { showContactCard: false });
});
const previewFinaleContact = bindContactCard(byId('finale-resume'));

const menuButton = byId('mobile-nav-toggle');
const primaryNav = byId('primary-nav');
const headerActions = menuButton.parentElement;
const interviewLink = byId('nav-resume').parentElement;
const finaleActions = document.querySelector('.invite-finale-actions');
const finaleCopy = finaleActions.parentElement;
const scrollCue = document.querySelector('.radio-scroll-cue').lastChild;
function setMobileMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  siteHeader.toggleAttribute('data-menu-open', open);
}
function layoutMobileControls() {
  const mobile = mobileLayout.matches;
  setMobileMenu(false);
  (mobile ? primaryNav : headerActions).append(interviewLink);
  (mobile ? byId('contact') : finaleCopy).append(finaleActions);
  storyNext.setAttribute('aria-label', mobile ? '点击进入开门动画' : '切换到下一句介绍');
  scrollCue.textContent = mobile ? '点击进入，或向下滑动' : '向下滚动继续观看';
}
layoutMobileControls();
mobileLayout.addEventListener('change', layoutMobileControls);
menuButton.addEventListener('click', () => setMobileMenu(!siteHeader.hasAttribute('data-menu-open')));
primaryNav.addEventListener('click', event => {
  if (mobileLayout.matches && event.target.closest('button, a')) setMobileMenu(false);
});
document.addEventListener('pointerdown', event => {
  if (!primaryNav.contains(event.target) && !menuButton.contains(event.target)) setMobileMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteHeader.hasAttribute('data-menu-open')) {
    setMobileMenu(false);
    menuButton.focus();
  }
});
siteHeader.addEventListener('focusout', event => {
  if (!siteHeader.contains(event.relatedTarget)) setMobileMenu(false);
});
const resumeLink = siteHeader.querySelector('.brand');
let sheetClosing = false;
function openResumeSheet() {
  if (resumeSheet.open) return;
  activeContact?.close();
  window.PlayroomBadge?.close();
  const frame = document.createElement('iframe');
  frame.name = 'playroom-resume';
  frame.title = '黄清文的个人简历';
  const embeddedPage = byId('embedded-resume');
  if (embeddedPage) frame.srcdoc = JSON.parse(embeddedPage.textContent);
  else {
    const url = new URL(resumeLink.href);
    url.searchParams.set('mode', document.documentElement.dataset.siteMode);
    frame.src = url.href;
  }
  resumeSheet.append(frame);
  resumeSheet.showModal();
  if (!reduced.matches) {
    resumeSheet.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }],
      { duration: 440, easing: 'cubic-bezier(.2,.75,.25,1)' });
  }
}
async function closeResumeSheet() {
  if (!resumeSheet.open || sheetClosing) return;
  sheetClosing = true;
  if (!reduced.matches) {
    const slide = resumeSheet.animate([{ transform: getComputedStyle(resumeSheet).transform }, { transform: 'translateY(-100%)' }],
      { duration: 260, easing: 'cubic-bezier(.45,0,.7,.4)' });
    await slide.finished.catch(() => {});
  }
  resumeSheet.close();
  resumeSheet.replaceChildren();
  sheetClosing = false;
  resumeLink.focus({ preventScroll: true });
  doorStory.wake();
}
resumeLink.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  openResumeSheet();
});
resumeSheet.addEventListener('cancel', event => {
  event.preventDefault();
  closeResumeSheet();
});
window.addEventListener('message', event => {
  if (resumeSheet.open && event.source === resumeSheet.firstElementChild?.contentWindow && event.data === 'playroom:close-resume') closeResumeSheet();
});
if (byId('embedded-resume') && new URLSearchParams(location.search).has('resume')) {
  const url = new URL(location.href);
  url.searchParams.delete('resume');
  history.replaceState(history.state, '', url);
  openResumeSheet();
}
const aiAnchors = new Set(['#ai', '#ai-motion', '#ai-prototype', '#cinema', '#contact']);
const aiAnchorRedirects = new Map([
  ['#ai-gallery', '#ai'],
  ['#ai-wall', '#ai'],
  ['#ai-cover', '#ai-prototype'],
  ['#ai-vue', '#ai'],
  ['#ai-skills', '#ai'],
]);
const readerScreens = [aiPage, cinema];
let lastReaderStop = theater.scrollTop;
let lastCinemaDistance = lastReaderStop - cinema.offsetTop;
function alignReaderScreen() {
  const previousStop = lastReaderStop;
  const currentStop = theater.scrollTop;
  lastReaderStop = currentStop;
  if (phase !== 'viewing' || aiPage.hidden || aiGallery.isTransitioning()) return;

  // An earlier chapter can reflow after a deep link has already landed on the title.
  const approachedCinema = lastCinemaDistance < -1;
  lastCinemaDistance = currentStop - cinema.offsetTop;
  const nearby = Math.min(96, theater.clientHeight * .14);
  for (const screen of readerScreens) {
    const top = screen.offsetTop;
    // A native swipe, wheel or scrollbar drag can reach the title from the workflow.
    // Hand off after the scroll settles so touch momentum and playback do not compete.
    if (screen === cinema && approachedCinema && currentStop > previousStop && currentStop >= top - nearby &&
        cinemaControls.playOnArrival()) return;
    if (currentStop > top) continue;
    const distance = Math.abs(top - currentStop);
    // Align on approach so another small scroll can move away from the screen.
    if (distance <= 1 || distance > nearby || distance >= Math.abs(top - previousStop)) continue;
    theater.scrollTo({ top, behavior: reduced.matches ? 'instant' : 'smooth' });
    return;
  }
}
if ('onscrollend' in theater) theater.addEventListener('scrollend', alignReaderScreen);
else {
  let readerScrollTimer;
  theater.addEventListener('scroll', () => {
    clearTimeout(readerScrollTimer);
    readerScrollTimer = setTimeout(alignReaderScreen, 160);
  }, { passive: true });
}

function mountCinema() {
  const cinema = document.getElementById('cinema');
  const posterObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    for (const film of cinema.querySelectorAll('video[data-poster]')) film.poster = film.dataset.poster;
    posterObserver.disconnect();
  }, { root: theater, rootMargin: '600px' });
  posterObserver.observe(cinema);
  const stage = cinema.querySelector('.cinema-stage');
  const picture = stage.querySelector('.finale-picture');
  const projection = stage.querySelector('.cinema-shot');
  const aperture = projection.querySelector('.cinema-aperture');
  const film = stage.querySelector('.cinema-curtain');
  const farewell = stage.querySelector('.finale-video');
  const reverse = stage.querySelector('.finale-reverse-video');
  const card = byId('finale-contact-card');
  const dolls = stage.querySelector('.finale-dolls');
  const activeGestures = new Map();
  // A streaming source can be upgraded once if the static host cannot seek to the matching pose.
  const farewellFps = 30;
  const lastFarewellFrame = Number(farewell.dataset.frames) - 1;
  const wheelDurationMs = 600;
  const pullbackDurationMs = 1600;
  let wheelMotion = null;
  let nearby = false;
  let pendingFrame = 0;
  let castState = 'idle';
  let castClip = farewell;
  let requestedClip = null;
  let switchFrame = null;
  let speedTimer;
  let paintedFrame = -1;
  let framing;

  function measureFraming() {
    const width = stage.clientWidth, height = stage.clientHeight;
    if (!width || !height || (framing?.width === width && framing.height === height)) return false;
    // Measure the projector opening between the curtains in the native wide shot.
    picture.style.transform = 'none';
    picture.style.translate = 'none';
    const screen = aperture.getBoundingClientRect();
    const square = picture.getBoundingClientRect();
    const view = stage.getBoundingClientRect();
    picture.style.removeProperty('translate');
    const x = screen.x + screen.width / 2;
    const y = screen.y + screen.height / 2;
    const zoom = Math.max((width + 2) / screen.width, (height + 2) / screen.height);
    picture.style.transformOrigin = `${x - square.x}px ${y - square.y}px`;
    framing = {
      width, height, zoom,
      panX: view.x + width / 2 - x, panY: view.y + height / 2 - y,
      slideScale: Math.min(width, height * 3) / (screen.width * zoom),
    };
    return true;
  }

  function frameProjection(closeUp) {
    if (closeUp === framing.closeUp) return;
    framing.closeUp = closeUp;
    stage.toggleAttribute('data-pullback', closeUp > 0);
    // A uniform camera scale keeps the screen, stairs, cast and their hit areas in register.
    picture.style.transform = closeUp > 0
      ? `translate(${framing.panX * closeUp}px, ${framing.panY * closeUp}px) scale(${framing.zoom ** closeUp})`
      : 'none';
    aperture.style.setProperty('--close-up', closeUp);
    aperture.style.setProperty('--slide-width', 100 * framing.slideScale ** closeUp + '%');
  }

  function paintCastFrame(frame) {
    if (frame === paintedFrame) return;
    paintedFrame = frame;
    const credits = recapEase(frame, 0, farewellFps / 2);
    stage.style.setProperty('--credits', credits);
    inviteFinale.inert = credits === 0;
  }

  function presentCastFrame(clip, time) {
    if (clip !== castClip || castState !== 'active' || clip.seeking) return;
    const frame = Math.min(lastFarewellFrame, Math.round(time * farewellFps));
    const view = clip === reverse ? 'reverse' : 'forward';
    if (stage.dataset.castView !== view) stage.dataset.castView = view;
    paintCastFrame(clip === reverse ? lastFarewellFrame - frame : frame);
  }

  for (const clip of [farewell, reverse]) {
    if (clip.requestVideoFrameCallback) {
      function followCast(_, { mediaTime }) {
        if (!clip.paused) presentCastFrame(clip, mediaTime);
        clip.requestVideoFrameCallback(followCast);
      }
      clip.requestVideoFrameCallback(followCast);
    }
    clip.addEventListener('ended', schedule);
  }

  function resetCastSpeed() {
    clearTimeout(speedTimer);
    if (farewell.playbackRate !== 1) farewell.playbackRate = 1;
  }

  function switchCastWhenReady() {
    const clip = requestedClip;
    if (clip.error) {
      castClip.pause();
      castClip = clip;
      castState = clip === reverse ? 'rewound' : 'finished';
      requestedClip = null;
      switchFrame = null;
      return;
    }
    if (clip.readyState < 2 || clip.seeking) return;
    const matchingFrame = clip === reverse ? lastFarewellFrame - paintedFrame : paintedFrame;
    // The visible film keeps moving during buffering. Follow its pose again after a slow seek.
    if (switchFrame === null || Math.abs(matchingFrame - switchFrame) > 2) switchFrame = matchingFrame;
    const time = switchFrame ? (switchFrame + .1) / farewellFps : 0;
    if (Math.abs(clip.currentTime - time) > .003) {
      if (time > 0 && (!clip.seekable.length || clip.seekable.end(clip.seekable.length - 1) < time)) {
        loadTrack(clip, true);
      } else {
        clip.currentTime = time;
      }
      return;
    }
    castClip.pause();
    castClip = clip;
    castState = 'active';
    requestedClip = null;
    switchFrame = null;
    presentCastFrame(clip, time);
  }

  function syncCast(closed) {
    if (!closed) {
      if (!castClip.paused) castClip.pause();
      castClip = farewell;
      requestedClip = null;
      switchFrame = null;
      castState = 'idle';
    } else if (reduced.matches) castState = 'finished';
    else if (castState === 'idle') castState = 'active';

    if (closed && requestedClip && !document.hidden && !theater.inert) switchCastWhenReady();
    const clip = castClip;
    const restingState = clip === reverse ? 'rewound' : 'finished';
    if (castState === 'active' && (clip.error || clip.ended)) castState = restingState;
    if (castState !== 'active' || document.hidden || theater.inert) {
      if (!clip.paused) clip.pause();
      resetCastSpeed();
      if (castState === 'idle' || castState === 'rewound') {
        if (farewell.currentTime > 0) farewell.currentTime = 0;
        stage.dataset.castView = 'opening';
        paintCastFrame(0);
      } else if (castState === 'finished') {
        stage.dataset.castView = 'poster';
        paintCastFrame(lastFarewellFrame);
      }
      return;
    }
    if (clip.paused && !clip.seeking && clip.hasAttribute('src')) {
      clip.play().catch(error => {
        if (error.name !== 'AbortError' && castClip === clip && castState === 'active') {
          castState = restingState;
          schedule();
        }
      });
    }
    if (!clip.requestVideoFrameCallback && !clip.paused && clip.readyState >= 2) {
      presentCastFrame(clip, clip.currentTime);
      schedule();
    }
  }

  function stopGesture(button) {
    const video = button.querySelector('video');
    video.pause();
    if (video.readyState) video.currentTime = 0;
    button.removeAttribute('data-playing');
    activeGestures.delete(button);
  }

  function stopGestures() {
    for (const button of activeGestures.keys()) stopGesture(button);
  }

  function playGesture(button, trigger) {
    if (dolls.inert || theater.inert || document.hidden) return;
    const video = button.querySelector('video');
    if (activeGestures.has(button) && !video.ended) return;
    if (trigger === 'activation') stopGestures();
    activeGestures.set(button, trigger);
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => {
      if (activeGestures.has(button) && video.paused) stopGesture(button);
    });
  }

  for (const button of dolls.querySelectorAll('button')) {
    const video = button.querySelector('video');
    video.addEventListener('playing', () => {
      if (activeGestures.has(button) && !video.paused) button.setAttribute('data-playing', '');
    });
    video.addEventListener('ended', () => {
      if (!video.ended) return;
      activeGestures.delete(button);
      button.removeAttribute('data-playing');
    });
    button.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') playGesture(button, 'hover');
    });
    button.addEventListener('click', event => {
      const hover = event.pointerType === 'mouse' || event.pointerType === 'pen';
      playGesture(button, hover ? 'hover' : 'activation');
    });
    button.addEventListener('blur', () => {
      if (activeGestures.get(button) === 'activation') stopGesture(button);
    });
  }

  function render(openCard) {
    const room = theater.getBoundingClientRect();
    const scene = cinema.getBoundingClientRect();
    const reading = phase === 'viewing' && !theater.hidden && !aiPage.hidden;
    const top = Math.round(theater.scrollTop + scene.top - room.top);
    const travel = cinemaEnd(top) - top;
    const curtainTravel = parseFloat(getComputedStyle(cinema).getPropertyValue('--curtain-travel'));
    const pullbackTravel = travel - curtainTravel;
    let distance = Math.round(theater.scrollTop - top);
    const previousScroll = framing?.scroll;
    if (reading && measureFraming() && previousScroll) {
      // Rotating the device reflows the preceding chapters. Keep the visible film position.
      const target = Math.round(previousScroll.pullback * pullbackTravel + previousScroll.shutter * curtainTravel);
      theater.scrollTop += target - distance;
      if (wheelMotion?.direction) wheelMotion.position = wheelMotion.lastTop = theater.scrollTop;
      else wheelMotion = null;
      distance = Math.round(theater.scrollTop - top);
    }
    if (wheelMotion?.direction) {
      advanceOpening(top, travel, curtainTravel);
      distance = Math.round(theater.scrollTop - top);
    }
    const visible = reading && distance > -room.height && distance < scene.height;
    const onStage = visible && distance > -room.height * .3;
    // The scroller and section bounds round independently at fractional viewport heights.
    const closed = onStage && (reduced.matches || distance >= travel - 1);
    const pullback = Math.min(1, Math.max(0, distance / (pullbackTravel || 1)));
    const shutter = closed ? 1 : Math.min(1, Math.max(0, (distance - pullbackTravel) / (curtainTravel || 1)));
    document.body.toggleAttribute('data-cinema-view', onStage);
    if (framing) {
      // Hold the fully revealed, lit room briefly before the curtain starts to move.
      if (reading) frameProjection(reduced.matches ? 0 : 1 - recapEase(pullback, 0, .9));
      framing.scroll = visible && distance >= 0 ? { pullback, shutter } : null;
    }
    stage.style.setProperty('--house-light', 1 - shutter);
    if (onStage && !reduced.matches) {
      if (!closed || castState === 'rewound' || castClip === reverse || requestedClip === reverse) loadTrack(film);
      if (!closed || castState !== 'finished') loadTrack(farewell, false);
      seekTrack(film, shutter, 30);
    }

    const focusedCredits = inviteFinale.contains(document.activeElement);
    syncCast(closed);
    if (castState === 'rewound' && !requestedClip && !theater.inert && !document.hidden) playOpening(-1);
    const finished = castState === 'finished' && !requestedClip;
    const wasFinished = stage.hasAttribute('data-turned');
    stage.toggleAttribute('data-turned', finished);
    dolls.inert = !finished || reduced.matches;
    if (dolls.inert || document.hidden || theater.inert) stopGestures();
    if (finished && (openCard ?? !wasFinished)) previewFinaleContact();
    if (!closed && card.open) card.close();
    if (!closed && focusedCredits && visible) cinema.focus({ preventScroll: true });
    if (finished && aiAnchors.has(location.hash) && location.hash !== '#contact') {
      history.replaceState(history.state, '', '#contact');
    } else if (visible && !finished && location.hash === '#contact') {
      history.replaceState(history.state, '', '#cinema');
    }
  }
  function cinemaTop() {
    return Math.round(theater.scrollTop + cinema.getBoundingClientRect().top - theater.getBoundingClientRect().top);
  }
  function cinemaEnd(top) {
    // Fractional section heights can put the calculated end one pixel beyond the scroll limit.
    return Math.min(top + cinema.offsetHeight - stage.offsetHeight, theater.scrollHeight - theater.clientHeight);
  }
  function scrollCast(distance) {
    if (!distance || castState === 'idle' || reduced.matches || theater.inert) return false;
    const clip = distance < 0 ? reverse : farewell;
    if (requestedClip && requestedClip !== clip) {
      requestedClip = null;
      switchFrame = null;
      schedule();
    }
    if (clip === reverse && (castState === 'rewound' || paintedFrame <= 0)) return false;
    if (clip === farewell && castState === 'finished') return false;
    if (castClip !== clip && requestedClip !== clip) {
      resetCastSpeed();
      requestedClip = clip;
      stopGestures();
      if (card.open) card.close();
      loadTrack(clip, false);
      schedule();
    }
    if (clip === farewell) {
      if (farewell.playbackRate !== 2) farewell.playbackRate = 2;
      clearTimeout(speedTimer);
      speedTimer = setTimeout(resetCastSpeed, 400);
    }
    return true;
  }
  function playOpening(direction) {
    if (wheelMotion?.direction === direction) return;
    const position = theater.scrollTop;
    wheelMotion = { direction, position, lastTop: position, time: performance.now() };
    schedule();
  }
  function playOnArrival() {
    if (reduced.matches || theater.inert || readerModalIsOpen() || wheelMotion?.direction === -1 ||
        theater.scrollTop >= cinemaEnd(cinemaTop()) - .5) return false;
    playOpening(1);
    return true;
  }
  function scrollCinema(distance, smoothApproach = true) {
    if (!distance || reduced.matches || theater.inert || aiPage.hidden) return false;
    const position = theater.scrollTop;
    const top = cinemaTop();
    const end = cinemaEnd(top);
    if (position >= end - .5 && scrollCast(distance)) {
      wheelMotion = null;
      return true;
    }
    const nearTitle = position >= top - Math.min(96, theater.clientHeight * .14);
    if (distance > 0 ? nearTitle && position < end - .5 : position > top + .5) {
      playOpening(Math.sign(distance));
      return true;
    }
    if (wheelMotion?.direction) wheelMotion = null;
    if (!smoothApproach) return false;
    if ((position <= top && position + distance <= top) || (position >= end - .5 && distance > 0)) {
      wheelMotion = null;
      return false;
    }
    // Add consecutive notches to their destination. A reversal starts at the visible frame.
    const continuing = wheelMotion && wheelMotion.lastTop === position &&
      Math.sign(wheelMotion.to - position) === Math.sign(distance);
    const to = Math.max(0, Math.min(end, (continuing ? wheelMotion.to : position) + distance));
    if (!continuing || to !== wheelMotion.to) {
      const now = performance.now();
      if (continuing) advanceWheel(now);
      const from = theater.scrollTop;
      wheelMotion = { from, to, started: now, lastTop: from };
      schedule();
    }
    return true;
  }
  function advanceOpening(top, travel, curtainTravel) {
    const motion = wheelMotion;
    const now = performance.now();
    const elapsed = Math.min(64, now - motion.time);
    motion.time = now;
    const end = top + travel;
    const wide = end - curtainTravel;
    const forward = motion.direction > 0;
    const movingCurtain = forward ? motion.position >= wide : motion.position > wide;
    let target = forward ? wide : top;
    let speed = (travel - curtainTravel) / pullbackDurationMs;
    if (movingCurtain) {
      // Media events resume either direction once the curtain can seek.
      if (!film.error && (!Number.isFinite(film.duration) || !film.seekable.length)) return;
      target = forward ? end : wide;
      speed = curtainTravel / (film.error ? wheelDurationMs : film.duration * 1000);
    }
    const step = motion.direction * elapsed * speed;
    motion.position = forward ? Math.min(target, motion.position + step) : Math.max(target, motion.position + step);
    theater.scrollTop = motion.position;
    motion.lastTop = theater.scrollTop;
    if (motion.position !== (forward ? end : top)) schedule();
    else wheelMotion = null;
  }
  function advanceWheel(now) {
    if (!wheelMotion) return;
    const { from, to, started, lastTop } = wheelMotion;
    // Keyboard scrolling, a dragged scrollbar or navigation takes over immediately.
    if (phase !== 'viewing' || reduced.matches || theater.inert || theater.hidden || aiPage.hidden || theater.scrollTop !== lastTop) {
      wheelMotion = null;
      return;
    }
    if (wheelMotion.direction) return;
    const t = Math.min(1, Math.max(0, (now - started) / wheelDurationMs));
    theater.scrollTop = interpolate(from, to, t * (2 - t));
    wheelMotion.lastTop = theater.scrollTop;
    if (t < 1) schedule();
    else wheelMotion = null;
  }
  function schedule() {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(now => {
      pendingFrame = 0;
      advanceWheel(now);
      render();
    });
  }
  function enter(credits, openCard = true) {
    wheelMotion = null;
    if (framing) framing.scroll = null;
    const top = cinemaTop();
    const end = credits || reduced.matches;
    castClip.pause();
    castClip = farewell;
    requestedClip = null;
    switchFrame = null;
    castState = end ? 'finished' : 'idle';
    theater.scrollTo({ top: end ? cinemaEnd(top) : top, behavior: 'instant' });
    render(end && openCard);
    lastReaderStop = theater.scrollTop;
    lastCinemaDistance = lastReaderStop - cinema.offsetTop;
    (end ? inviteFinale : cinema).focus({ preventScroll: true });
    if (end) return;
    if (document.readyState === 'complete') playOnArrival();
    else {
      // The browser restores the initial fragment while the page is loading.
      window.addEventListener('load', () => requestAnimationFrame(() => {
        if (location.hash === '#cinema' && Math.abs(theater.scrollTop - cinemaTop()) <= 1) playOnArrival();
      }), { once: true });
    }
  }

  new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    schedule();
  }, { root: theater }).observe(cinema);
  theater.addEventListener('scroll', () => { if (nearby) schedule(); }, { passive: true });
  new ResizeObserver(schedule).observe(stage);
  new MutationObserver(schedule).observe(theater, { attributes: true, attributeFilter: ['hidden', 'inert'] });
  reduced.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      castClip.pause();
      resetCastSpeed();
      stopGestures();
    }
    schedule();
  });
  farewell.addEventListener('playing', () => {
    if (castState === 'active' && !reduced.matches) loadTrack(reverse);
  });
  for (const video of [film, farewell, reverse]) {
    for (const event of ['loadeddata', 'canplay', 'seeked', 'error']) video.addEventListener(event, schedule);
  }
  return { enter, scrollCinema, playOnArrival };
}
const cinemaControls = mountCinema();

function openRecapReader(index) {
  pages.scrollTop = shelf.offsetTop;
  const card = cartridgeButtons[index];
  alignShelfCard(card);
  selectWork(works[index], card);
  theater.hidden = false;
  byId('mountedCart').hidden = false;
  crtScreen.classList.add('lit');
  setPhase('viewing');
  cartridgeTime = totalMs;
  buildTracks();
  progress = target = 1;
  prepareReader();
  aiPage.hidden = false;
  aiGallery.measure();
}
function updateReadingChapter() {
  const inAI = theater.scrollTop >= aiPage.offsetTop - 1;
  if (inAI) {
    const room = theater.getBoundingClientRect();
    const midpoint = room.top + room.height / 2;
    let current = 0;
    if (cinema.getBoundingClientRect().top <= midpoint) current = 2;
    else if (aiWorkflowSection.getBoundingClientRect().top <= midpoint) current = 1;
    if (!aiSectionLinks[current].hasAttribute('aria-current')) {
      for (const link of aiSectionLinks) link.removeAttribute('aria-current');
      aiSectionLinks[current].setAttribute('aria-current', 'location');
    }
  }
  if (inAI === document.body.hasAttribute('data-reading-ai')) return;
  document.body.toggleAttribute('data-reading-ai', inAI);
  siteHeader.classList.toggle('over-ai', inAI);
  hidePreview();
  if (inAI && !aiAnchors.has(location.hash)) history.replaceState(history.state, '', '#ai');
  if (!inAI && aiAnchors.has(location.hash)) {
    history.replaceState(history.state, '', '#recap-end');
    aiMotionNotes.hidden = true;
  }
  renderStory();
}
new ResizeObserver(() => {
  if (phase === 'viewing' && !aiPage.hidden) updateReadingChapter();
}).observe(aiPage);
function positionComputer() {
  pages.scrollTop = shelf.offsetTop;
  doorStory.positionChanged();
  renderStory();
}
let directoryNavOrigin;
let transientDirectory = false;
let directoryTimer, focusBeforeDirectory;

function setDirectoryExpanded(expanded) {
  clearTimeout(directoryTimer);
  directoryTimer = undefined;
  for (const button of rackDirectoryButtons) {
    button.setAttribute('aria-expanded', String(expanded && transientDirectory && button === focusBeforeDirectory));
  }
  pages.inert = expanded;
  if (phase === 'viewing') theater.inert = expanded;
}

function openRackDirectory(button, category) {
  clearTimeout(directoryTimer);
  const deskAvailable = phase === 'shelf' || (phase === 'ready' && progress === 0 && target === 0);
  if (!deskAvailable || readerModalIsOpen() || projectDirectory.isOpen) return;
  focusBeforeDirectory = button;
  transientDirectory = true;
  hidePreview();
  setDirectoryExpanded(true);
  projectDirectory.show(category);
}

function hideDirectory(transition) {
  transientDirectory = false;
  projectDirectory.hide(transition);
  setDirectoryExpanded(false);
  doorStory.wake();
}

function dismissNavDirectory(restoreFocus = false) {
  if (!transientDirectory || readerModalIsOpen()) return;
  const focusInPanel = directoryPanel.contains(document.activeElement);
  hideDirectory('dropdown');
  if (restoreFocus || focusInPanel) focusBeforeDirectory?.focus({ preventScroll: true });
  else if (document.activeElement === document.body) focusBeforeDirectory?.focus({ preventScroll: true });
}

function syncSection({ directoryFromComputer = false, playEntry = false, smoothReader = false } = {}) {
  aiGallery.cancelTransition();
  activeContact?.close();
  clearTimeout(directoryTimer);
  aiGallery.closePreview();
  if (directoryPreview.open) directoryPreview.close();
  const hash = aiAnchorRedirects.get(location.hash) ?? location.hash;
  if (hash !== location.hash) history.replaceState(null, '', hash);
  const directoryIndex = projectDirectory.indexForHash(hash);
  const directoryWasOpen = projectDirectory.isOpen;
  if (directoryIndex !== -1) {
    if (!directoryWasOpen || transientDirectory) {
      transientDirectory = false;
      directoryNavOrigin = history.state?.fromProjectNav;
      doorStory.reset();
      if (phase !== 'shelf') closeRecap();
      setDirectoryExpanded(true);
      if (!directoryNavOrigin) positionComputer();
    }
    projectDirectory.show(directoryIndex, { transition: directoryFromComputer ? 'computer' : 'dropdown' });
    return;
  }
  const returningToNav = directoryWasOpen && !transientDirectory && directoryNavOrigin?.hash === hash;
  if (directoryWasOpen) {
    hideDirectory(transientDirectory ? 'none' : 'dropdown');
    navProjects.focus({ preventScroll: true });
  }
  const homeDestination = hash === '#about' || hash === '#home';
  if (homeDestination && !returningToNav && phase !== 'shelf') closeRecap();
  if (playEntry && !directoryWasOpen && phase === 'shelf' && doorStory.enterFromNav()) return;
  if (!returningToNav && homeDestination && shelfIsOpen() && doorStory.returnHome(() => {
    renderStory();
    intro.focus({ preventScroll: true });
  })) return;
  doorStory.reset();
  const recapIndex = hash.startsWith('#recap/') ? works.findIndex(work => work.id === hash.slice(7)) : -1;
  const readerDestination = recapIndex !== -1 || aiAnchors.has(hash) || hash === '#recap-end';
  if (phase !== 'shelf' && !(phase === 'viewing' && readerDestination)) closeRecap();
  aiMotionNotes.hidden = hash !== '#ai-motion';
  if (readerDestination) {
    const openingReader = phase !== 'viewing';
    if (openingReader) openRecapReader(recapIndex === -1 ? works.length - 1 : recapIndex);
    if (recapIndex !== -1) {
      jumpToRecap(recapIndex);
      reader.focus({ preventScroll: true });
      announce('正在查看' + workName(works[recapIndex]));
    } else if (hash === '#recap-end') {
      byId('recapChapter').scrollIntoView({ block: 'end', behavior: 'instant' });
      if (openingReader) {
        reader.focus({ preventScroll: true });
        announce('已回到' + works.at(-1).title + '末尾');
      }
    } else if (hash === '#cinema' || hash === '#contact') {
      cinemaControls.enter(hash === '#contact', history.state?.showContactCard);
    } else {
      const destination = byId(hash.slice(1));
      if (smoothReader && !openingReader) {
        const offset = destination.getBoundingClientRect().top - theater.getBoundingClientRect().top;
        aiGallery.scrollToScreen(theater.scrollTop + offset);
      } else destination.scrollIntoView({ block: 'start' });
      if (destination.matches('.wf-preview-open')) {
        const revealLinkedChat = () => {
          const chatWindow = destination.querySelector('.wf-desktop');
          if (location.hash === hash && destination.matches('.wf-preview-open')
              && chatWindow.getBoundingClientRect().bottom > theater.getBoundingClientRect().bottom) {
            chatWindow.scrollIntoView({ block: 'center', behavior: 'instant' });
          }
        };
        // On initial navigation the browser restores the #ai-prototype fragment at load.
        if (document.readyState === 'complete') revealLinkedChat();
        else window.addEventListener('load', () => requestAnimationFrame(revealLinkedChat), { once: true });
      }
      destination.focus({ preventScroll: true });
    }
    if (returningToNav && directoryNavOrigin.readerTop != null) theater.scrollTop = directoryNavOrigin.readerTop;
    updateReadingChapter();
    aiGallery.restoreHistory();
  } else if (returningToNav) {
    pages.scrollTop = directoryNavOrigin.scrollTop;
  } else if (hash === '#projects' || hash === '#about' || hash === '#home' || !hash) {
    pages.scrollTop = hash === '#projects' ? shelf.offsetTop : 0;
    if (hash === '#home') intro.focus({ preventScroll: true });
  }
  doorStory.positionChanged();
  renderStory();
}
function goToSection(hash, state = null, { smoothReader = false } = {}) {
  if (location.hash !== hash) history.pushState(state, '', hash);
  else if (state) history.replaceState(state, '', hash);
  syncSection({ playEntry: hash === '#projects', smoothReader });
}
function openDirectoryProject(item, card, categoryHash) {
  if (!projectDirectory.isOpen) return;
  if (transientDirectory) {
    // Only choosing a card adds the directory to Back history.
    directoryNavOrigin = { hash: location.hash, scrollTop: pages.scrollTop };
    if (phase === 'viewing') directoryNavOrigin.readerTop = theater.scrollTop;
    history.pushState({ fromProjectNav: directoryNavOrigin }, '', categoryHash);
    transientDirectory = false;
  }
  if (phase !== 'shelf') closeRecap();
  if (!shelfIsOpen()) positionComputer();

  const rect = card.getBoundingClientRect();
  const cardStyle = getComputedStyle(card);
  const cardTransform = new DOMMatrixReadOnly(cardStyle.transform);
  const cardScale = Math.hypot(cardTransform.a, cardTransform.b);
  const railScale = parseFloat(getComputedStyle(card.closest('.directory-rail')).scale) || 1;
  const scale = directoryPanel.getBoundingClientRect().width / directoryPanel.offsetWidth * railScale * cardScale;
  const width = card.offsetWidth * scale, height = card.offsetHeight * scale;
  const left = rect.left + (rect.width - width) / 2;
  const top = rect.top + (rect.height - height) / 2;
  const takeoff = {
    bounds: { x: left, y: top, left, top, width, height },
    roll: Math.atan2(cardTransform.b, cardTransform.a) * 180 / Math.PI,
    opacity: parseFloat(cardStyle.opacity),
    printed: card.classList.contains('directory-card-print'),
    art: Array.from(card.children, child => child.cloneNode(true)),
  };
  const button = cartridgeButtons[works.indexOf(item)];
  if (button) history.pushState(null, '', card.hash);
  card.setAttribute('data-departing', '');
  hideDirectory('computer');
  insert(item, button, {
    takeoff,
    onOpen: button ? null : () => projectDirectory.openPreview(item, card),
  });
}
const projectDirectory = createProjectDirectory({
  works,
  assetUrl,
  screen: crtGlass,
  currentCoverSurface,
  reducedMotion: reduced,
  onChoose: openDirectoryProject,
  onPreviewClose() {
    if (phase === 'previewing') syncSection({ directoryFromComputer: true });
  },
  onCategoryChange(hash) {
    if (!transientDirectory && hash !== location.hash) history.replaceState(history.state, '', hash);
  },
  onExit: dismissDirectory,
});
function dismissDirectory(restoreFocus = true) {
  if (!projectDirectory.isOpen || readerModalIsOpen()) return;
  if (transientDirectory) dismissNavDirectory(restoreFocus);
  else if (history.state?.fromProjectShelf || history.state?.fromProjectNav) history.back();
  else {
    history.replaceState(null, '', '#projects');
    syncSection();
  }
}

rackDirectoryButtons.forEach((button, category) => {
  button.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || directoryTimer) return;
    directoryTimer = setTimeout(() => openRackDirectory(button, category), 90);
  });
  button.addEventListener('pointerleave', () => {
    clearTimeout(directoryTimer);
    directoryTimer = undefined;
  });
  button.onclick = () => openRackDirectory(button, category);
});
directoryPanel.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'touch' && transientDirectory) {
    directoryTimer = setTimeout(() => dismissNavDirectory(false), 170);
  }
});
directoryPanel.addEventListener('pointerenter', () => clearTimeout(directoryTimer));
document.addEventListener('focusin', event => {
  if (transientDirectory && !directoryPanel.contains(event.target) && !directoryPreview.contains(event.target)) dismissNavDirectory(false);
});
window.addEventListener('hashchange', syncSection);
function selectRoomTab(hash) {
  // Activating the destination again also works while its film is still loading.
  if (!doorStory.finishTravelTo(hash)) goToSection(hash);
}
byId('nav-about').onclick = () => selectRoomTab('#about');
navProjects.onclick = () => selectRoomTab('#projects');
async function playAiShutter(onClosed) {
  if (document.querySelector('.ai-shutter')) return;
  if (reduced.matches) return onClosed();

  const shutter = document.createElement('div');
  shutter.className = 'ai-shutter';
  shutter.setAttribute('aria-hidden', 'true');
  shutter.append(document.createElement('i'), document.createElement('i'));
  document.body.append(shutter);
  const blades = Array.from(shutter.children);
  const slide = (opening) => Promise.all(blades.map((blade, index) => {
    const outside = index === 0 ? 'translateY(-100%)' : 'translateY(100%)';
    const positions = opening ? ['translateY(0)', outside] : [outside, 'translateY(0)'];
    return blade.animate({ transform: positions }, {
      duration: opening ? 390 : 210,
      easing: opening ? 'ease-out' : 'ease-in',
      fill: 'forwards',
    }).finished;
  }));
  const origin = location.href;
  try {
    await slide(false);
    if (location.href === origin) onClosed();
    await slide(true);
  } finally {
    shutter.remove();
  }
}
byId('nav-ai').onclick = () => {
  const nearby = Math.abs(aiPage.offsetTop - theater.scrollTop) <= 2 * theater.clientHeight;
  if (phase === 'viewing' && nearby && !projectDirectory.isOpen) goToSection('#ai', null, { smoothReader: true });
  else playAiShutter(() => goToSection('#ai'));
};
for (const link of aiSectionLinks) {
  if (link.hash === '#cinema') continue;
  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goToSection(link.hash, null, { smoothReader: true });
  });
}
syncSection();
function atFirstCover() {
  return phase === 'viewing' && theater.scrollTop <= 1 && selected === cartridgeButtons[0];
}
async function returnToComputer() {
  if (!(await leaveReader())) return;
  setPhase('ready');
  crtScreen.focus({ preventScroll: true, focusVisible: false });
  announce('已返回电脑，卡带 1 仍在机内');
}
// A wheel sequence that reached the cover from below must finish there.
// Only count a fresh upward sequence that started on the cover.
let lastWheelTime = -Infinity, coverWheelDistance = null;
let pendingInsert = false;
function enterFirstProject() {
  if (pendingInsert || phase !== 'shelf' || shelf.inert || stage.inert) return;
  pendingInsert = true;
  insert(works[0], cartridgeButtons[0]).finally(() => { pendingInsert = false; });
}
let holdUpwardWheel = false;
window.addEventListener('wheel', event => {
  if (projectDirectory.isOpen || readerModalIsOpen() || event.ctrlKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  let distance = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  const now = performance.now();
  const freshGesture = now - lastWheelTime > 220;
  lastWheelTime = now;
  if (doorStory.consumeWheel(distance, now)) { event.preventDefault(); return; }
  if (freshGesture || distance > 0) holdUpwardWheel = false;
  if (freshGesture) coverWheelDistance = atFirstCover() && distance < 0 ? 0 : null;
  // Consume the momentum of a backward gesture at the page it just reached.
  if (holdUpwardWheel) {
    event.preventDefault();
    return;
  }
  if (!atFirstCover() || distance > 0) coverWheelDistance = null;
  if (phase === 'viewing') {
    const overReader = theater.contains(event.target);
    const innerList = overReader && event.target.closest('.wf-paper, .chanjing-task-list, .cc-current-scroll');
    if (innerList) {
      const start = innerList.scrollTop;
      const limit = innerList.scrollHeight - innerList.clientHeight;
      const next = Math.max(0, Math.min(limit, start + distance));
      const remainder = distance - (next - start);
      if (!event.cancelable || Math.abs(remainder) < 1) return;
      innerList.scrollTop = next;
      distance = remainder;
    }
    if (event.cancelable && aiGallery.consumeWheel(distance, now, event.deltaMode)) {
      event.preventDefault();
      return;
    }
    const overCinema = !overReader || event.target === theater || cinema.contains(event.target);
    if (event.cancelable && overCinema && cinemaControls.scrollCinema(distance)) {
      event.preventDefault();
      return;
    }
    if (coverWheelDistance !== null && distance < 0) {
      event.preventDefault();
      coverWheelDistance -= distance;
      if (coverWheelDistance >= 180) {
        coverWheelDistance = null;
        holdUpwardWheel = true;
        returnToComputer();
      }
    } else if (!overReader || (innerList && event.cancelable)) {
      event.preventDefault();
      theater.scrollTop += distance;
    }
    return;
  }
  if (phase === 'shelf') {
    const onShelf = shelfIsOpen();
    if (onShelf && distance < 0 && stage.scrollTop > 1 && shelfCanScroll()) {
      if (!stage.contains(event.target)) {
        event.preventDefault();
        stage.scrollTop += distance;
      }
      return;
    }
    if (distance < 0) {
      ++session;
      if (onShelf) {
        event.preventDefault();
        goToSection('#about');
        return;
      }
    }
    if (distance > 0 && onShelf) {
      event.preventDefault();
      if (freshGesture) enterFirstProject();
    } else if (!pages.contains(event.target)) {
      event.preventDefault();
      pages.scrollTop += distance;
    }
    return;
  }
  event.preventDefault();
  if (phase !== 'ready') return;
  if (distance > 0) {
    if (target !== 1) zoom(1);
    return;
  }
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
  updateRecapProgress();
  if (next > 1 && phase === 'viewing') theater.scrollTop += (next - 1) * pixelsPerZoom;
}
let lastTouchX = 0, lastTouchY = 0, coverTouch = null, shelfTouch = null, touchZoom = false;
let freshGalleryTouch = true;
window.addEventListener('touchstart', event => {
  freshGalleryTouch = true;
  if (projectDirectory.isOpen || event.target.closest('.header-actions')) return;
  const touch = event.touches[0];
  lastTouchX = touch.clientX;
  lastTouchY = touch.clientY;
  shelfTouch = phase === 'shelf' && shelfIsOpen() && stage.scrollTop <= 1 && event.touches.length === 1
    ? { x: touch.clientX, y: touch.clientY } : null;
  coverTouch = event.touches.length === 1 && atFirstCover() ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });
window.addEventListener('touchmove', event => {
  if (projectDirectory.isOpen || event.target.closest('.header-actions') || event.touches.length !== 1 || readerModalIsOpen()) return;
  const touch = event.touches[0];
  const distance = lastTouchY - touch.clientY;
  const vertical = Math.abs(distance) > Math.abs(lastTouchX - touch.clientX);
  lastTouchX = touch.clientX;
  lastTouchY = touch.clientY;
  if (phase === 'viewing' && vertical && event.cancelable && theater.contains(event.target)) {
    const consumed = aiGallery.consumeScroll(distance, freshGalleryTouch);
    freshGalleryTouch = false;
    if (consumed) {
      event.preventDefault();
      return;
    }
  }
  if (phase === 'viewing' && cinema.contains(event.target) && event.cancelable && vertical && cinemaControls.scrollCinema(distance, false)) {
    event.preventDefault();
    return;
  }
  if (shelfTouch) {
    const pull = touch.clientY - shelfTouch.y;
    if (Math.abs(pull) > Math.abs(touch.clientX - shelfTouch.x)) {
      if (event.cancelable) event.preventDefault();
      if (pull < -40) { shelfTouch = null; enterFirstProject(); }
      else if (pull > 20) { shelfTouch = null; goToSection('#about'); }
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
    if (phase === 'ready') {
      touchZoom = true;
      zoomFromScroll(distance / 300, 300);
    } else {
      theater.scrollTop += distance;
    }
  }
}, { passive: false });
function finishTouch(event) {
  if (projectDirectory.isOpen) return;
  const cancelled = event.type === 'touchcancel';
  if (!cancelled && coverTouch && atFirstCover() && !readerModalIsOpen()) {
    const touch = event.changedTouches[0];
    const pull = touch.clientY - coverTouch.y;
    if (pull >= 100 && pull > Math.abs(touch.clientX - coverTouch.x)) returnToComputer();
  }
  if (touchZoom && phase === 'ready') zoom(cancelled || target < .2 ? 0 : 1);
  coverTouch = null;
  touchZoom = false;
}
window.addEventListener('touchend', finishTouch, { passive: true });
window.addEventListener('touchcancel', finishTouch, { passive: true });
window.addEventListener('keydown',e=>{
  if (e.defaultPrevented || projectDirectory.isOpen || readerModalIsOpen()) return;
  if (phase === 'viewing' && document.body.hasAttribute('data-cinema-view') &&
      !e.ctrlKey && !e.altKey && !e.metaKey && (!e.shiftKey || e.key === ' ') &&
      (e.target === document.body || e.target === theater || e.target === cinema || e.target === inviteFinale)) {
    const direction = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
    if (direction && cinemaControls.scrollCinema(direction, false)) {
      e.preventDefault();
      return;
    }
  }
  if (e.key === 'Escape') {
    if (previewAnchor) hidePreview();
    else reset();
  }
  if (phase !== 'ready' || siteHeader.contains(e.target) || wallShelf.contains(e.target)) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    zoom(target + (e.key === 'ArrowDown' ? .25 : -.25));
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    zoom(1);
  }
});
window.addEventListener('resize', () => {
  if (phase !== 'shelf') {
    buildTracks();
    refreshRecapEntry();
  }
});
