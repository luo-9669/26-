const assetUrl = path => window.playroomAssets?.[path] ?? path;
const groups = window.playroomCaseGroups;
const byId = id => document.getElementById(id);
const shelf = byId('shelf'), stage = byId('stage'), room = byId('room');
const collection = byId('collection'), projectSwitch = byId('projectSwitch');
const camera = byId('camera'), flight = byId('flight'), reader = byId('recapReader');
const enter = byId('enter'), eject = byId('eject'), theater = byId('theater');
const wallShelf = byId('radio-wall-shelf');
const roomShade = room.querySelector('.radio-room-shade');
const radioTheme = () => document.documentElement.dataset.theme === 'radio';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const works = groups.flatMap(group => group.works);
const wordSegments = new Intl.Segmenter('zh-CN', { granularity: 'word' });
const cartridgeButtons = [];
const readerButtons = [];
const legacyCarts = new Map();
const rackThemes = [
  { name: '蝉镜', themes: ['app', 'studio'] },
  { name: 'Jogg', themes: ['jogg'] },
  { name: '蝉圈圈', themes: ['circle'] },
];
let phase = 'shelf', session = 0, selected, progress = 0, target = 0, animationFrame;
let selectedArt;
const motions = new Set();
function setPhase(next) {
  document.body.dataset.phase = phase = next;
  syncShelfControls();
}
function syncShelfControls() {
  if (phase === 'shelf') return;
  const canSelectInRoom = radioTheme() && (phase === 'inserting' || (phase === 'ready' && progress === 0));
  shelf.inert = !canSelectInRoom;
}
function announce(text) { byId('status').textContent = text; }
const flightMs = 1340, seatMs = 260;
const totalMs = flightMs + seatMs;
let cartridgeTime = 0;
const crtGlass = byId('glass');
function renderBootPercent() {
  const state = crtGlass.dataset.cover;
  const percent = Math.floor(100 * cartridgeTime / totalMs);
  const text = state === 'unavailable' ? '加载失败' : `${percent}%`;
  if (crtGlass.dataset.bootLabel === text) return;
  crtGlass.dataset.bootLabel = text;
  const column = percent % 10;
  const row = Math.floor(percent / 10);
  crtGlass.style.setProperty('--boot-frame', `${column * 100 / 9}% ${row * 10}%`);
}

function placeComputerRoom() {
  const radio = radioTheme();
  if (radio) {
    shelf.append(stage);
    for (const { cards, buttons } of racks) cards.append(...buttons);
  } else {
    byId('pages').after(stage);
    cartridgeButtons.forEach((button, index) => legacyCarts.get(works[index].theme).append(button));
  }
  cartridgeButtons.forEach((button, index) => {
    const work = works[index];
    button.querySelector('.cart-art').src = assetUrl(radio ? work.front : work.art);
  });
  stage.hidden = !radio && phase === 'shelf';
  syncShelfControls();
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
  projectPreview.querySelector('figcaption').textContent = workName(work);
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
  return `${work.group} · ${work.title}`;
}
for (const group of groups) {
  const section = caseElement('section', 'shelf-group');
  section.dataset.caseTheme = group.theme;
  const heading = caseElement('h2', '', group.name);
  heading.id = `shelf-${group.theme}`;
  section.setAttribute('aria-labelledby', heading.id);
  const carts = caseElement('div', 'shelf-carts');
  legacyCarts.set(group.theme, carts);
  section.append(heading, carts);
  collection.append(section);

  for (const [groupIndex, work] of group.works.entries()) {
    const index = cartridgeButtons.length;
    const button = caseElement('button', 'cart');
    button.type = 'button';
    button.dataset.caseTheme = work.theme;
    button.setAttribute('aria-label', `插入${workName(work)}卡带`);
    button.style.setProperty('--arrival-delay', `${index * 48}ms`);
    const box = caseElement('span', 'cart-box');
    const pocket = caseElement('span', 'cart-pocket');
    const art = cartridgeImage(work.art);
    art.className = 'cart-art';
    pocket.append(caseElement('span', 'cart-brand', work.group), caseElement('span', 'caption', work.title));
    box.append(art, pocket);
    button.append(box);
    button.onpointerenter = button.onblur = () => button.classList.remove('landed');
    button.onclick = () => insert(work, button);
    carts.append(button);
    cartridgeButtons.push(button);

    const mini = caseElement('button', groupIndex === 0 && index > 0 ? 'project-group-start' : '');
    mini.type = 'button';
    mini.setAttribute('aria-label', `查看${workName(work)}`);
    mini.setAttribute('aria-controls', work.id);
    mini.setAttribute('aria-pressed', 'false');
    mini.append(cartridgeImage(work.front));
    mini.onpointerenter = event => { if (event.pointerType !== 'touch') showPreview(work, mini); };
    mini.onpointerleave = mini.onblur = () => { if (previewAnchor === mini) hidePreview(); };
    mini.onfocus = () => { if (mini.matches(':focus-visible')) showPreview(work, mini); };
    mini.onclick = () => {
      hidePreview();
      if (phase === 'viewing') jumpToRecap(index);
    };
    projectSwitch.append(mini);
    readerButtons.push(mini);
  }
}
byId('workCount').textContent = String(works.length).padStart(2, '0');

const racks = rackThemes.map(({ name, themes }) => {
  const rack = caseElement('div', 'cartridge-rack');
  const face = caseElement('span', 'rack-face');
  const label = caseElement('span', 'rack-name', name);
  const cards = caseElement('div', 'rack-cards');
  const buttons = cartridgeButtons.filter(button => themes.includes(button.dataset.caseTheme));
  rack.dataset.caseTheme = themes[0];
  label.id = `rack-name-${themes[0]}`;
  rack.setAttribute('role', 'group');
  rack.setAttribute('aria-labelledby', label.id);
  face.append(label, caseElement('span', 'rack-count', String(buttons.length)));
  rack.append(face, cards);
  wallShelf.append(rack);

  buttons.forEach((button, position) => {
    button.style.setProperty('--stack-depth', position);
    button.style.setProperty('--card-layer', buttons.length - position);
  });
  return { cards, buttons };
});

function coverUrl(work) {
  return assetUrl(work.detailImages?.[0]?.file ?? work.cover);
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

  const sources = caseElement('ul', 'case-comparison-sources');
  sources.setAttribute('aria-label', '竞品来源');
  for (const { label, url } of competitors.flatMap(competitor => competitor.sources)) {
    const item = caseElement('li');
    const link = caseElement('a', '', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    item.append(link);
    sources.append(item);
  }
  section.append(heading, taskLine, table, method, notes, sources);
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

const caseLeaderLayouts = new WeakMap();
const caseLeaderObserver = new ResizeObserver(entries => {
  const layouts = new Set(entries.map(entry => caseLeaderLayouts.get(entry.target)));
  for (const layout of layouts) layout();
});

function caseLeaderPath(className) {
  const layer = caseElement('div', className);
  layer.setAttribute('aria-hidden', 'true');
  const segments = Array.from({ length: 3 }, () => caseElement('span', 'case-leader-segment'));
  layer.append(...segments);
  return { layer, segments };
}

function positionCaseLine(segments, startX, startY, bendX, endX, endY) {
  const points = [[startX, startY], [bendX, startY], [bendX, endY], [endX, endY]];
  for (const [index, segment] of segments.entries()) {
    const [x, y] = points[index];
    const [nextX, nextY] = points[index + 1];
    segment.style.left = `${Math.min(x, nextX)}px`;
    segment.style.top = `${Math.min(y, nextY)}px`;
    segment.style.width = `${Math.abs(nextX - x) + 1.4}px`;
    segment.style.height = `${Math.abs(nextY - y) + 1.4}px`;
  }
}

function positionCasePoint(element, x, y) {
  element.style.left = `${x}px`;
  element.style.top = `${y}px`;
}

function caseScreenLeaders(screen, frame, shot, note, heading, label, pin, routes) {
  const focusPath = pin && caseLeaderPath('case-screen-leader');
  const dot = pin && caseElement('span', 'case-screen-pin');
  if (focusPath) {
    focusPath.layer.append(dot);
    screen.append(focusPath.layer);
  }
  const wires = routes.map(({ preview }) => {
    const path = caseLeaderPath('case-route-wire');
    const start = caseElement('span', 'case-route-port');
    const arrow = caseElement('span', 'case-route-arrow');
    path.layer.append(start, arrow);
    screen.append(path.layer);
    return { ...path, start, arrow, preview };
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

    if (focusPath) {
      const pinX = shotX + shot.offsetWidth * pin[0] / 100;
      const bend = stacked ? frameRight + 5 : (frameRight + note.offsetLeft) / 2;
      const endX = stacked ? Math.min(bend - 5, label.offsetLeft + label.offsetWidth + 9) : note.offsetLeft - 10;
      const endY = stacked ? noteTop + label.offsetTop + label.offsetHeight / 2 : alignedTop + headingCenter;
      positionCaseLine(focusPath.segments, pinX, pinY, bend, endX, endY);
      positionCasePoint(dot, pinX, pinY);
    }

    if (!wires.length) return;
    const routeBend = stacked ? frameRight + 10 : frameRight + (note.offsetLeft - frameRight) * .7;
    const sourceX = shotX + shot.offsetWidth;
    const last = wires.at(-1).preview;
    const originY = alignedTop + last.offsetTop + last.offsetHeight / 2;
    const sourceY = Math.min(shotY + shot.offsetHeight - 10, Math.max(shotY + 10, originY));
    for (const wire of wires) {
      const { preview, start, arrow } = wire;
      const targetX = note.offsetLeft + preview.offsetLeft + (stacked ? preview.offsetWidth + 6 : -6);
      const targetY = alignedTop + preview.offsetTop + preview.offsetHeight / 2;
      wire.layer.classList.toggle('from-right', stacked);
      positionCaseLine(wire.segments, sourceX, sourceY, routeBend, targetX, targetY);
      positionCasePoint(start, sourceX, sourceY);
      positionCasePoint(arrow, targetX, targetY);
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
  const hero = caseElement('div', 'case-hero');
  const cover = new Image(1200, 740);
  cover.className = 'case-cover';
  cover.alt = '';
  cover.loading = 'lazy';
  cover.src = coverUrl(work);
  cover.onerror = () => cover.classList.add('case-cover-unavailable');
  const heroCopy = caseElement('div', 'case-hero-copy');
  heroCopy.append(caseElement('p', 'case-kicker', workName(work)), title, caseElement('p', 'case-intro', work.intro));
  hero.append(cover, heroCopy);

  const sections = work.sections.map(caseSection);
  const lead = caseElement('div', 'case-lead');
  lead.append(caseElement('p', 'case-scope', work.role), ...sections.slice(0, 1));
  if (comparison) lead.append(comparison);
  lead.append(...sections.slice(1, 2));
  const closing = caseElement('div', 'case-closing');
  closing.append(...sections.slice(2), caseElement('p', 'case-takeaway', work.takeaway));
  article.append(hero, lead, caseEvidence(work), closing);
  return article;
}
function prepareReader() {
  if (reader.childElementCount) return;
  reader.append(...works.map(caseArticle));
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
  const button = cartridgeButtons[index];
  if (!button || button === selected) return;
  selectWork(works[index], button);
  buildTracks();
  announce(`正在查看${workName(works[index])}`);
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
  if (selected) selected.disabled = false;
  selectedArt?.removeAttribute('style');
  selected = button;
  selectedArt = button.querySelector('.cart-art');
  // Keep the takeoff position when the shelf loses hover or focus.
  selectedArt.style.translate = getComputedStyle(selectedArt).translate;
  selectedArt.style.visibility = 'hidden';
  button.disabled = true;
  flight.firstElementChild.src = selectedArt.src;
  byId('flightFront').src = byId('mountedCart').src = assetUrl(work.front);
  byId('screenTitle').textContent = work.title;
  byId('screenType').textContent = work.group;
  updateScreen(work);
  readerButtons.forEach((mini, i) => {
    mini.setAttribute('aria-pressed', String(works[i] === work));
  });
}
async function insert(work, button) {
  const radio = radioTheme();
  const replacing = radio && (phase === 'inserting' || (phase === 'ready' && target === 0));
  if ((phase !== 'shelf' && !replacing) || button.disabled || shelf.inert || (radio ? wallShelf.inert : collection.inert)) return;
  const id = ++session;
  const mounted = byId('mountedCart');
  const screen = byId('screen');
  if (replacing) {
    setPhase('inserting');
    enter.hidden = mounted.hidden = true;
    screen.classList.remove('lit');
    flight.hidden = reduced.matches;
    announce(`正在更换为${workName(work)}`);
    await runCartridge(0, id, Math.min(cartridgeTime, 380));
    if (id !== session) return;
  } else {
    shelf.classList.add('in-view');
    const arrivals = shelf.getAnimations({ subtree: true }).filter(animation => animation.animationName === 'card-arrive');
    if (arrivals.length) {
      await Promise.allSettled(arrivals.map(animation => animation.finished));
      if (id !== session || shelf.inert || !shelf.classList.contains('in-view')) return;
    }
  }
  cartridgeTime = 0;
  selectWork(work, button);
  if (radioTheme()) alignShelfCard(button);
  flight.hidden = reduced.matches;
  stage.hidden = eject.hidden = false;
  setPhase('inserting');
  eject.focus({ preventScroll:true });
  announce(`正在插入${workName(work)}`);
  buildTracks();
  await runCartridge(totalMs, id);
  if (id !== session) return;
  mounted.hidden = false;
  flight.hidden = true;
  renderBootPercent();
  if (!reduced.matches && crtGlass.dataset.cover !== 'unavailable') {
    await new Promise(resolve => setTimeout(resolve, 180));
    if (id !== session) return;
  }
  screen.classList.add('lit');
  setPhase('ready');
  enter.hidden = false;
  enter.focus({ preventScroll:true });
  if (radioTheme()) {
    enter.textContent = '查看作品';
    announce(`${work.title}已插入，可以查看作品或更换卡带`);
  } else {
    enter.textContent = matchMedia('(pointer:coarse)').matches ? '上滑或轻触，进入作品　↑' : '向下滚动，进入作品　↓';
    announce(`${work.title}已开机，可以滚动或按回车进入作品`);
  }
}
function buildTracks() {
  for (const motion of motions) motion.cancel();
  motions.clear();
  const front = byId('flightFront');
  // Read both ends of the flight in viewport coordinates before applying the CRT zoom.
  const activeZoom = camera.style.transform;
  camera.style.transform = '';
  const bounds = selectedArt.getBoundingClientRect();
  const opening = selected.querySelector('.cart-pocket').getBoundingClientRect().top;
  const socket = byId('slot');
  const slot = socket.getBoundingClientRect();
  camera.style.transform = activeZoom;
  const pocketOverlap = radioTheme() ? 0 : Math.max(0, bounds.bottom - opening);
  Object.assign(flight.style, { left: `${bounds.left}px`, top: `${bounds.top}px`, width: `${bounds.width}px`, height: `${bounds.height}px` });
  const socketStyle = getComputedStyle(socket);
  const widthFraction = parseFloat(socketStyle.getPropertyValue('--case-width')) / 100;
  const seatedPercent = parseFloat(socketStyle.getPropertyValue('--seated-edge'));
  const dx = slot.x + slot.width / 2 - bounds.x - bounds.width / 2;
  const scale = slot.width * widthFraction / bounds.width;
  const dy = slot.y + slot.height / 2 - (bounds.y + bounds.height / 2) - bounds.height * scale / 2;
  const move = (x, y, size, yaw = 0, roll = 0) =>
    `perspective(900px) translate(${x}px, ${y}px) scale(${size}) rotateY(${yaw}deg) rotate(${roll}deg)`;
  const takeoff = { transform: move(0, 0, 1), clipPath: `inset(0 0 ${pocketOverlap}px 0)`, offset: 0 };
  const atSlot = { transform: move(dx, dy, scale), clipPath: 'inset(0)', offset: 1 };
  if (radioTheme()) {
    const previewX = innerWidth * .51 - (bounds.x + bounds.width / 2);
    const previewY = innerHeight * .42 - (bounds.y + bounds.height / 2);
    const previewScale = Math.min(innerWidth * .56, 330) / bounds.width;
    const reveal = Math.max(19, pocketOverlap + 9);
    const faceCamera = move(previewX, previewY, previewScale);
    track(roomShade, [
      { opacity: 0 }, { opacity: .64, offset: .45 }, { opacity: .64, offset: .65 }, { opacity: 0 },
    ], flightMs, 'linear');
    track(front, [{ opacity: 0 }, { opacity: 0, offset: .31 }, { opacity: 1, offset: .38 }, { opacity: 1 }], flightMs, 'linear');
    track(flight.firstElementChild, [{ opacity: 1 }, { opacity: 1, offset: .31 }, { opacity: 0, offset: .38 }, { opacity: 0 }], flightMs, 'linear');
    track(flight, [
      { ...takeoff, easing: 'ease-out' },
      { transform: move(0, -reveal, 1), clipPath: 'inset(0)', offset: .17, easing: 'ease-in' },
      { transform: move(previewX * .72, previewY * .86, previewScale * .85, -68, -4), offset: .34, easing: 'ease-out' },
      { transform: faceCamera, offset: .48 },
      { transform: faceCamera, offset: .63, easing: 'cubic-bezier(.45, 0, .65, 1)' },
      atSlot,
    ], flightMs, 'linear');
  } else {
    track(stage, [{ opacity: 0 }, { opacity: 1 }], 650);
    track(room, [{ translate: '0 85svh' }, { translate: '0 0' }], 1020, 'cubic-bezier(.2,.75,.2,1)');
    track(front, [{ opacity: 0 }, { opacity: 0, offset: .34 }, { opacity: 1, offset: .85 }, { opacity: 1 }], flightMs);
    track(flight.firstElementChild, [{ opacity: 1 }, { opacity: 1, offset: .34 }, { opacity: 0, offset: .85 }, { opacity: 0 }], flightMs);
    track(flight, [
      takeoff,
      { transform: move(0, -pocketOverlap, 1), clipPath: 'inset(0)', offset: .16 },
      { transform: move(dx * .23, -Math.max(40, pocketOverlap + 12), 1.12, 0, -5), offset: .28 },
      { transform: move(dx, dy - 24, scale), offset: .86 },
      atSlot,
    ], flightMs);
  }
  track(flight,[
    { transform:move(dx,dy,scale), clipPath:'inset(0 0 0% 0)' },
    { transform:move(dx,dy+bounds.height*scale*seatedPercent/100,scale),clipPath:`inset(0 0 ${seatedPercent}% 0)` }
  ], seatMs, 'ease-in-out', flightMs);
}
// Leave enough overscan for both the rounded CRT corners and the bezel stickers.
const glassOverscan = 1.25;
const glassHandoff = .74;
function drawZoom(amount = progress, source) {
  if (!source) {
    camera.style.transform = '';
    source = crtGlass.getBoundingClientRect();
  }
  const { width, height } = source;
  if (!width || !height) return;
  const cx = source.x + width / 2;
  const cy = source.y + height / 2;
  const scrollY = radioTheme() ? stage.scrollTop : 0;
  const scale = (Math.max(innerWidth/width, innerHeight/height) * glassOverscan) ** amount;
  const x = (1 - scale) * cx + (innerWidth / 2 - cx) * amount;
  const y = (1 - scale) * (cy + scrollY) + (innerHeight / 2 - cy) * amount;
  camera.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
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
  const index = cartridgeButtons.indexOf(selected);
  const page = reader.children[index].firstElementChild;
  const cover = page.querySelector('img');
  cover.loading = 'eager';
  const theaterTop = theater.offsetTop;
  // A wide display can show a crop from below the fold of the full-size page.
  theater.style.height = `${Math.max(innerHeight - theaterTop, reader.offsetTop + page.offsetHeight)}px`;
  jumpToRecap(index);
  const dest = cover.getBoundingClientRect();
  const coverScale = Math.max(source.width / dest.width, source.height / dest.height);
  sharedZoom = { source, coverScale, centerX: dest.x + dest.width/2, centerY: dest.y - theaterTop + dest.height/2, theaterTop };
}
function paintSharedZoom() {
  if (!sharedZoom) measureSharedZoom();
  const { source, coverScale, centerX, centerY, theaterTop } = sharedZoom;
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
  const y = rest * (innerHeight / 2 - theaterTop - centerY * scale);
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
  syncShelfControls();
  paintSharedZoom();
  if (progress === 0) {
    theater.hidden = true;
    clearSharedZoom();
  } else if (progress===1) {
    clearSharedZoom();
    setPhase('viewing'); enter.hidden=true; theater.hidden=false;
    aiPage.hidden = false;
    reader.scrollTop = 0;
    jumpToRecap(cartridgeButtons.indexOf(selected));
    reader.focus({ preventScroll:true });
    renderStory();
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
    if (id !== session) return;
    progress = zoomFrom * (1 - t*t*(3-2*t));
    if (sharedZoom) paintSharedZoom();
    else drawZoom();
  });
  if (id !== session) return;
  theater.hidden = true;
  clearSharedZoom();
  byId('screen').classList.remove('lit');
  flight.hidden = reduced.matches;
  byId('mountedCart').hidden = true;
  alignShelfCard(selected);
  if (radioTheme()) selectedArt.style.removeProperty('translate');
  buildTracks();
  await runCartridge(0, id);
  if (id !== session) return;
  closeRecap();
  if (location.hash === '#recap-end' || location.hash === '#ai-motion') history.replaceState(null, '', '#projects');
  selected.focus({ preventScroll: true });
  announce('已退出复盘');
}
function closeRecap() {
  ++session;
  ++coverRequest;
  cancelAnimationFrame(animationFrame);
  readerFade?.cancel();
  readerFade = null;
  clearSharedZoom();
  theater.scrollTop = 0;
  aiPage.hidden = true;
  aiMotionNotes.hidden = true;
  document.body.removeAttribute('data-reading-ai');
  siteHeader.classList.remove('over-ai');
  for (const motion of motions) motion.cancel();
  motions.clear();
  byId('screen').classList.remove('lit');
  byId('mountedCart').hidden = true;
  delete crtGlass.dataset.cover;
  delete crtGlass.dataset.bootLabel;
  crtGlass.style.removeProperty('--boot-frame');
  crtGlass.setAttribute('aria-label', '电脑待机');
  camera.style.transform=''; progress=target=0;
  flight.hidden=enter.hidden=eject.hidden=theater.hidden=true;
  stage.hidden = !radioTheme();
  setPhase('shelf');
  shelf.inert = false;
  selected.classList.add('landed');
  selected.disabled = false;
  selectedArt.removeAttribute('style');
  alignShelfCard(selected);
  renderStory();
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
const aiMotionNotes = byId('ai-motion-notes');
const lines = [...intro.querySelectorAll('.story-line')];
const poses = [...intro.querySelectorAll('.story-art > img')];
const storyProps = [...intro.querySelectorAll('.story-props img')];
intro.style.setProperty('--beats', lines.length);
const siteHeader = byId('site-header');
let currentLine = -1;

const resumeDialog = byId('resume-dialog');
let resumeTrigger;
const storyInterval = 2700;
let autoplay = !reduced.matches;
let storyTimer;
const doorStory = createRadioDoor({ pages, intro, shelf, reduced, lines, storyInterval: 2300,
  canAdvance: () => autoplay && !resumeDialog.open && !document.hidden && phase === 'shelf',
  onArrive: () => {
    history.replaceState(null, '', '#projects');
    shelf.focus({ preventScroll: true });
    renderStory();
  }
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
resumeDialog.addEventListener('close', () => {
  resumeTrigger?.focus({ preventScroll: true });
  resumeTrigger = null;
  scheduleStory();
});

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
        glyph.style.setProperty('--delay', `${order++ * 17}ms`);
        glyph.textContent = char;
        destination.append(glyph);
      }
    }
  }
  line.replaceChildren(plain, visible);
}
function renderStory() {
  const travel = Math.max(1, intro.offsetHeight - pages.clientHeight);
  const next = Math.min(lines.length - 1, Math.max(0, Math.floor(pages.scrollTop / travel * lines.length)));
  const readingCases = phase === 'viewing' || phase === 'leaving-reader';
  const onShelf = readingCases || pages.scrollTop >= shelf.offsetTop - siteHeader.offsetHeight / 2;
  wallShelf.inert = !onShelf || intro.hasAttribute('data-exiting');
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
placeComputerRoom();
renderStory();
setAutoplay(autoplay);
const shelfIsOpen = () => pages.scrollTop >= shelf.offsetTop - 1;
const shelfScroller = () => radioTheme() ? stage : collection;
const shelfCanScroll = () => shelfScroller().scrollHeight > shelfScroller().clientHeight + 1;
function alignShelfCard(card) {
  if (!shelfCanScroll()) return;
  const scroller = shelfScroller();
  const viewport = scroller.getBoundingClientRect();
  const bounds = card.getBoundingClientRect();
  const top = viewport.top + (radioTheme() ? siteHeader.offsetHeight : 0);
  if (bounds.top < top + 12) scroller.scrollTop += bounds.top - top - 12;
  else if (bounds.bottom > viewport.bottom - 12) scroller.scrollTop += bounds.bottom - viewport.bottom + 12;
}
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
  const wasOnShelf = shelfIsOpen();
  applyTheme(option.dataset.theme);
  layoutAiRibbon();
  placeComputerRoom();
  if (wasOnShelf) pages.scrollTop = shelf.offsetTop;
  if (phase !== 'shelf') {
    buildTracks();
    drawZoom();
  }
  doorStory.positionChanged();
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
const aiCover = byId('ai-cover');
const aiReelStage = byId('ai-reel-stage');
const aiStrip = byId('ai-strip');
const aiTickets = [...aiStrip.children];
const aiTicketChoices = [...aiCover.querySelectorAll('[data-ai-ticket]')];
const aiTicketNames = aiTickets.map(ticket => ticket.querySelector('strong').textContent.trim());
const ticketPositions = ['center', 'right', 'left'];
const aiTicketCount = aiTickets.length;
let selectedAiTicket = 0;
let renderedAiPosition = -1;

function aiReelTravel() {
  return aiCover.offsetHeight - aiReelStage.offsetHeight;
}

function renderAiReel() {
  const travel = aiReelTravel();
  if (travel <= 0) return;
  const progress = Math.min(1, Math.max(0, (theater.scrollTop - aiCover.offsetTop) / travel));
  const position = progress * (aiTicketCount - 1);
  const nearest = Math.round(position);
  const displayPosition = reduced.matches ? nearest : position;
  if (displayPosition === renderedAiPosition) return;
  renderedAiPosition = displayPosition;
  const selectionChanged = nearest !== selectedAiTicket;
  selectedAiTicket = nearest;

  aiTickets.forEach((ticket, index) => {
    const centerDistance = index - displayPosition;
    const halfLoop = aiTicketCount / 2;
    // The rear face of the loop wraps beyond the visible ends of the foreground.
    const offset = (centerDistance + halfLoop + aiTicketCount) % aiTicketCount - halfLoop;
    const depth = Math.min(1, Math.abs(offset));
    const edgeOpacity = Math.min(1, (halfLoop - Math.abs(offset)) / .34);
    const mobileOffset = offset * (.22 + .78 * depth ** 4);
    ticket.style.setProperty('--ticket-offset', offset.toFixed(4));
    ticket.style.setProperty('--ticket-mobile-offset', mobileOffset.toFixed(4));
    ticket.style.setProperty('--ticket-depth', depth.toFixed(4));
    ticket.style.setProperty('--ticket-stack', String(Math.round((halfLoop - Math.abs(offset)) * 70) + 1));
    ticket.style.opacity = edgeOpacity.toFixed(3);
    ticket.style.pointerEvents = edgeOpacity > .25 ? '' : 'none';
    if (!selectionChanged) return;
    const slot = (index - nearest + aiTicketCount) % aiTicketCount;
    ticket.dataset.position = ticketPositions[slot];
    aiTicketChoices[index].setAttribute('aria-pressed', String(slot === 0));
  });
  drawAiRibbon(displayPosition);
}

function selectAiTicket(index) {
  const target = (index + aiTicketCount) % aiTicketCount;
  const top = aiCover.offsetTop + aiReelTravel() * target / (aiTicketCount - 1);
  theater.scrollTo({ top, behavior: 'instant' });
  renderAiReel();
  return target;
}

function stepAiTicket(direction) {
  const target = selectAiTicket(selectedAiTicket + direction);
  announce(aiTicketNames[target]);
}

byId('ai-prev').onclick = () => stepAiTicket(-1);
byId('ai-next').onclick = () => stepAiTicket(1);
aiTicketChoices.forEach((choice, index) => {
  choice.onclick = () => selectAiTicket(index);
});
aiStrip.addEventListener('focusin', event => {
  const index = aiTickets.indexOf(event.target);
  if (index >= 0 && event.target.matches(':focus-visible')) selectAiTicket(index);
});
aiStrip.addEventListener('click', event => {
  const ticket = event.target.closest('a');
  if (!ticket || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  goToSection(ticket.hash);
});
aiStrip.addEventListener('wheel', event => {
  if (event.ctrlKey || resumeDialog.open) return;
  const { deltaX, deltaY } = event;
  const horizontal = event.shiftKey ? deltaX || deltaY : Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : 0;
  const start = aiCover.offsetTop;
  const end = start + aiReelTravel();
  if (!horizontal || theater.scrollTop < start - 1 || theater.scrollTop > end + 1) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? theater.clientHeight : 1;
  event.preventDefault();
  theater.scrollTop = Math.max(start, Math.min(end, theater.scrollTop + horizontal * unit));
}, { passive: false });
aiCover.addEventListener('keydown', event => {
  const stops = { ArrowLeft: selectedAiTicket - 1, ArrowRight: selectedAiTicket + 1, Home: 0, End: aiTicketCount - 1 };
  if (!Object.hasOwn(stops, event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  selectAiTicket(stops[event.key]);
  if (aiStrip.contains(event.target)) aiTickets[selectedAiTicket].focus({ preventScroll: true });
  else if (event.target.hasAttribute('data-ai-ticket')) aiTicketChoices[selectedAiTicket].focus({ preventScroll: true });
  else announce(aiTicketNames[selectedAiTicket]);
});

let aiSwipe = null;
aiStrip.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  aiSwipe = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });
aiStrip.addEventListener('touchend', event => {
  if (!aiSwipe) return;
  const touch = event.changedTouches[0];
  const x = touch.clientX - aiSwipe.x;
  const y = touch.clientY - aiSwipe.y;
  aiSwipe = null;
  if (Math.abs(x) < 38 || Math.abs(x) < 1.5 * Math.abs(y)) return;
  if (event.cancelable) event.preventDefault();
  stepAiTicket(x < 0 ? 1 : -1);
}, { passive: false });
aiStrip.addEventListener('touchcancel', () => { aiSwipe = null; }, { passive: true });

const aiRibbon = aiCover.querySelector('.ai-ribbon');
const aiRibbonPaint = aiRibbon.getContext('2d');
const aiTicketImages = aiTickets.map(ticket => ticket.querySelector('img'));
const aiRibbonBends = [
  {
    upper: [[.065, 1.11], [.19, .82], [.34, .63], [.63, .53]],
    lower: [[.135, 1.18], [.27, .94], [.38, .72], [.65, .57]],
    offset: 2,
    shade: .17,
  },
  {
    upper: [[.28, .36], [.43, .24], [.70, .29], [.86, -.15]],
    lower: [[.30, .40], [.51, .37], [.73, .42], [.93, -.06]],
    offset: 1,
    shade: .10,
  },
];

let aiRibbonLayout;

function miniatureAiTicket(image, index, palette) {
  const tile = document.createElement('canvas');
  tile.width = 256;
  tile.height = 132;
  const paint = tile.getContext('2d');
  paint.fillStyle = palette.paper;
  paint.fillRect(0, 0, tile.width, tile.height);
  paint.strokeStyle = palette.line;
  paint.lineWidth = 2.2;
  paint.strokeRect(5, 5, 246, 122);
  paint.fillStyle = palette.line;
  paint.fillRect(12, 14, 100, 104);
  if (image.naturalWidth) {
    const cropWidth = Math.min(image.naturalWidth, image.naturalHeight * 100 / 104);
    const cropHeight = cropWidth * 104 / 100;
    paint.drawImage(image, (image.naturalWidth - cropWidth) * .58, (image.naturalHeight - cropHeight) / 2,
      cropWidth, cropHeight, 12, 14, 100, 104);
  }
  paint.strokeRect(12, 14, 100, 104);
  paint.setLineDash([3, 3]);
  paint.beginPath();
  paint.moveTo(197, 9);
  paint.lineTo(197, 123);
  paint.stroke();
  paint.fillStyle = palette.ink;
  paint.font = 'bold 21px sans-serif';
  paint.fillText(aiTicketNames[index].split(' ')[0], 121, 38, 67);
  paint.font = 'bold 25px sans-serif';
  paint.fillText(String(index + 1).padStart(2, '0'), 207, 52);
  for (let x = 204; x < 242; x += 4) paint.fillRect(x, 62, x % 3 === 0 ? 2 : 1, 30);
  paint.fillStyle = palette.accent;
  paint.fillRect(121, 92, 45, 15);
  return tile;
}

function pointOnAiBend([start, lead, trail, end], t) {
  const u = 1 - t;
  return start.map((coordinate, axis) => u ** 3 * coordinate
    + 3 * u * u * t * lead[axis] + 3 * u * t * t * trail[axis] + t ** 3 * end[axis]);
}

function layoutAiRibbon() {
  const width = aiRibbon.clientWidth;
  const height = aiRibbon.clientHeight;
  if (!width || !height || !aiRibbonPaint) return;
  const scale = Math.min(devicePixelRatio || 1, 1.5);
  aiRibbon.width = Math.ceil(width * scale);
  aiRibbon.height = Math.ceil(height * scale);
  const style = getComputedStyle(aiReelStage);
  const palette = {
    paper: style.getPropertyValue('--ticket-stock').trim(),
    ink: style.getPropertyValue('--ticket-ink').trim(),
    line: style.getPropertyValue('--ticket-line').trim(),
    accent: style.getPropertyValue('--ticket-accent').trim(),
    backdrop: style.getPropertyValue('--ai-background').trim(),
  };
  const tiles = aiTicketImages.map((image, index) => miniatureAiTicket(image, index, palette));
  const tileWidth = tiles[0].width;
  const repeatWidth = tileWidth * tiles.length;
  const print = document.createElement('canvas');
  print.width = repeatWidth + tileWidth;
  print.height = tiles[0].height;
  const printPaint = print.getContext('2d');
  [...tiles, tiles[0]].forEach((tile, index) => printPaint.drawImage(tile, index * tileWidth, 0));
  const columns = 96;
  const stride = tileWidth * 6 / columns;
  const bends = aiRibbonBends.map(bend => {
    const upper = bend.upper.map(([x, y]) => [x * width, y * height]);
    const lower = bend.lower.map(([x, y]) => [x * width, y * height]);
    const path = new Path2D();
    path.moveTo(...upper[0]);
    path.bezierCurveTo(...upper[1], ...upper[2], ...upper[3]);
    path.lineTo(...lower[3]);
    path.bezierCurveTo(...lower[2], ...lower[1], ...lower[0]);
    path.closePath();
    const transforms = Array.from({ length: columns }, (_, column) => {
      const t = column / columns;
      const [x, y] = pointOnAiBend(upper, t);
      const [nextX, nextY] = pointOnAiBend(upper, t + 1 / columns);
      const [bottomX, bottomY] = pointOnAiBend(lower, t);
      return [
        scale * (nextX - x) / stride, scale * (nextY - y) / stride,
        scale * (bottomX - x) / print.height, scale * (bottomY - y) / print.height,
        scale * x, scale * y,
      ];
    });
    return { path, transforms, offset: bend.offset, shade: bend.shade };
  });
  aiRibbonLayout = { width, height, scale, palette, print, tileWidth, repeatWidth, stride, bends };
  renderAiReel();
  drawAiRibbon(Math.max(0, renderedAiPosition));
}

function drawAiRibbon(position) {
  if (!aiRibbonLayout) return;
  const paint = aiRibbonPaint;
  const { width, height, scale, palette, print, tileWidth, repeatWidth, stride, bends } = aiRibbonLayout;
  paint.setTransform(scale, 0, 0, scale, 0, 0);
  paint.clearRect(0, 0, width, height);
  for (const { path, transforms, offset, shade } of bends) {
    paint.save();
    paint.clip(path);
    paint.fillStyle = palette.paper;
    paint.fillRect(0, 0, width, height);
    // Feed the repeated print through the same curves as the scroll position changes.
    const shift = (offset + position) * tileWidth;
    const stripWidth = stride + 2;
    transforms.forEach((transform, column) => {
      paint.setTransform(...transform);
      const sourceX = (column * stride + shift) % repeatWidth;
      paint.drawImage(print, sourceX, 0, stripWidth, print.height, 0, 0, stripWidth, print.height);
    });
    paint.setTransform(scale, 0, 0, scale, 0, 0);
    paint.globalAlpha = shade;
    paint.fillStyle = palette.backdrop;
    paint.fillRect(0, 0, width, height);
    paint.restore();
    paint.strokeStyle = palette.line;
    paint.lineWidth = 1;
    paint.stroke(path);
  }
}

new ResizeObserver(layoutAiRibbon).observe(aiRibbon);
aiTicketImages.forEach(image => image.addEventListener('load', layoutAiRibbon));
reduced.addEventListener('change', renderAiReel);
const inviteFinale = byId('contact');
const aiAnchors = new Set(['#ai', '#contact', ...aiTickets.map(ticket => ticket.hash)]);
const finaleArt = inviteFinale.querySelector('.invite-finale-art');
const finaleEntranceThreshold = .66;
new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.intersectionRatio >= finaleEntranceThreshold) finaleArt.classList.add('has-arrived');
    else if (!entry.isIntersecting) finaleArt.classList.remove('has-arrived');
  }
}, { root: theater, threshold: [0, finaleEntranceThreshold] }).observe(finaleArt);
function openRecapEnd() {
  const last = works.length - 1;
  pages.scrollTop = shelf.offsetTop;
  const card = cartridgeButtons[last];
  alignShelfCard(card);
  selectWork(works[last], card);
  shelf.inert = true;
  collection.inert = false;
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
  renderAiReel();
  const inAI = theater.scrollTop >= aiPage.offsetTop - 1;
  if (inAI === document.body.hasAttribute('data-reading-ai')) return;
  document.body.toggleAttribute('data-reading-ai', inAI);
  siteHeader.classList.toggle('over-ai', inAI);
  hidePreview();
  if (inAI && !aiAnchors.has(location.hash)) history.replaceState(null, '', '#ai');
  if (!inAI && aiAnchors.has(location.hash)) {
    history.replaceState(null, '', '#recap-end');
    aiMotionNotes.hidden = true;
  }
  renderStory();
}
function syncSection() {
  const hash = location.hash;
  if (hash === '#about' && phase === 'shelf' && shelfIsOpen() && doorStory.returnHome(() => {
    renderStory();
    intro.focus({ preventScroll: true });
  })) return;
  doorStory.reset();
  const readerDestination = aiAnchors.has(hash) || hash === '#recap-end';
  if (phase !== 'shelf' && !(phase === 'viewing' && readerDestination)) closeRecap();
  aiMotionNotes.hidden = hash !== '#ai-motion';
  if (readerDestination) {
    if (phase !== 'viewing') openRecapEnd();
    if (hash === '#recap-end') theater.scrollTop = aiPage.offsetTop - theater.clientHeight;
    else {
      const destination = byId(hash.slice(1));
      destination.scrollIntoView({ block: 'start' });
      destination.focus({ preventScroll: true });
    }
    updateReadingChapter();
  } else {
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
byId('nav-projects').onclick = () => {
  goToSection('#projects');
  if (radioTheme()) shelf.focus({ preventScroll: true });
};
byId('nav-ai').onclick = () => goToSection('#ai');
syncSection();
function openResume(event) {
  resumeTrigger = event.currentTarget;
  byId('copy-result').textContent = '';
  window.PlayroomBadge?.close();
  resumeDialog.showModal();
  scheduleStory();
}
byId('nav-resume').onclick = openResume;
byId('finale-resume').onclick = openResume;
byId('finale-replay').onclick = () => {
  goToSection('#about');
  intro.focus({ preventScroll: true });
};
byId('copy-invite').onclick = async () => {
  try {
    await navigator.clipboard.writeText(byId('invite-text').value);
    byId('copy-result').textContent = '已复制';
  } catch {
    const inviteText = byId('invite-text');
    inviteText.focus({ preventScroll: true });
    inviteText.select();
    byId('copy-result').textContent = '请手动复制选中的文字';
  }
};
function atFirstCover() {
  return phase === 'viewing' && theater.scrollTop <= 1 && selected === cartridgeButtons[0];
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
    const onShelf = shelfIsOpen();
    const inComputerRoom = onShelf && radioTheme();
    const scroller = shelfScroller();
    const scrollShelf = distance > 0 ? !inComputerRoom : scroller.scrollTop > 1;
    if (onShelf && scrollShelf && shelfCanScroll()) {
      if (!scroller.contains(event.target)) {
        event.preventDefault();
        scroller.scrollTop += distance;
      }
      return;
    }
    if (distance < 0) {
      ++session;
      if (inComputerRoom) {
        event.preventDefault();
        goToSection('#about');
        return;
      }
    }
    if (distance > 0 && onShelf) {
      event.preventDefault();
      if (!pendingInsert && (!inComputerRoom || freshGesture)) {
        const hovered = inComputerRoom ? null : document.elementFromPoint(event.clientX, event.clientY)?.closest('#collection .cart');
        const button = hovered ?? cartridgeButtons[0];
        pendingInsert = true;
        insert(works[cartridgeButtons.indexOf(button)], button).finally(() => { pendingInsert = false; });
      }
    } else if (!pages.contains(event.target)) {
      event.preventDefault();
      pages.scrollTop += distance;
    }
    return;
  }
  event.preventDefault();
  if (phase !== 'ready') return;
  if (radioTheme() && distance > 0) {
    if (freshGesture) zoom(1);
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
  zoomTick();
  if (next > 1 && phase === 'viewing') theater.scrollTop += (next - 1) * pixelsPerZoom;
}
let lastTouchY = 0, coverTouch = null, shelfTouch = null;
window.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  lastTouchY = touch.clientY;
  shelfTouch = doorStory.enabled() && phase === 'shelf' && shelfIsOpen() && shelfScroller().scrollTop <= 1 && event.touches.length === 1
    ? { x: touch.clientX, y: touch.clientY } : null;
  coverTouch = event.touches.length === 1 && atFirstCover() ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });
window.addEventListener('touchmove', event => {
  if (event.touches.length !== 1 || resumeDialog.open) return;
  const touch = event.touches[0];
  if (shelfTouch) {
    const pull = touch.clientY - shelfTouch.y;
    if (pull < -10) shelfTouch = null;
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
  if (resumeDialog.open) return;
  if (e.key === 'Escape') {
    if (previewAnchor) hidePreview();
    else reset();
  }
  if (phase !== 'ready' || siteHeader.contains(e.target) || wallShelf.contains(e.target)) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    zoom(target + (e.key === 'ArrowDown' ? .25 : -.25));
  }
  if (e.key === 'Enter' && e.target !== eject) {
    e.preventDefault();
    zoom(1);
  }
});
window.addEventListener('resize', () => {
  if (phase !== 'shelf') {
    buildTracks();
    if (sharedZoom) { measureSharedZoom(); paintSharedZoom(); }
    else drawZoom();
  }
});
