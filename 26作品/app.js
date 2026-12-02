const assetUrl = path => window.playroomAssets?.[path] ?? path;
const byId = id => document.getElementById(id);
const shelf = byId('shelf'), stage = byId('stage');
const projectSwitch = byId('projectSwitch');
const flight = byId('flight'), reader = byId('recapReader');
const flightDirectoryCard = byId('flightDirectoryCard');
const crtScreen = byId('screen'), theater = byId('theater');
const wallShelf = byId('radio-wall-shelf');
const navProjects = byId('nav-projects');
const directoryToggle = byId('nav-directory-toggle');
const projectTab = navProjects.parentElement;
const directoryPanel = byId('project-directory');
const roomShade = stage.querySelector('.radio-room-shade');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const catalog = window.playroomCaseGroups.flatMap(group => group.works);
const featuredIds = ['chanjing-web-create', 'chanjing-web-ppt', 'chanjing-app-home'];
const featuredWorks = featuredIds.map(id => catalog.find(work => work.id === id)).filter(Boolean);
const works = [...featuredWorks, ...catalog.filter(work => !featuredIds.includes(work.id))];
const wordSegments = new Intl.Segmenter('zh-CN', { granularity: 'word' });
const cartridgeButtons = [];
const readerButtons = [];
const rackTitles = new Map();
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
  return work.group ? `${work.group} · ${work.title}` : work.title;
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
for (const [index, work] of works.entries()) {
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

  const startsGroup = index > 0 && works[index - 1].group !== work.group;
  const mini = caseElement('button', startsGroup ? 'project-group-start' : '');
  mini.type = 'button';
  mini.setAttribute('aria-label', `查看${workName(work)}`);
  mini.setAttribute('aria-controls', work.id);
  mini.setAttribute('aria-pressed', 'false');
  mini.append(cartridgeImage(work.front));
  mini.onpointerenter = event => {
    if (event.pointerType === 'touch') return;
    if (mini.getAttribute('aria-pressed') === 'true') hidePreview();
    else showPreview(work, mini);
  };
  mini.onpointerleave = mini.onblur = () => { if (previewAnchor === mini) hidePreview(); };
  mini.onfocus = () => { if (mini.matches(':focus-visible')) showPreview(work, mini); };
  mini.onclick = () => {
    hidePreview();
    if (phase === 'viewing') jumpToRecap(index);
  };
  projectSwitch.append(mini);
  readerButtons.push(mini);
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
  face.append(label, caseElement('span', 'rack-count', String(buttons.length)));
  cards.append(...buttons);
  rack.append(face, cards);
  wallShelf.append(rack);

  buttons.forEach((button, position) => {
    button.style.setProperty('--stack-depth', position);
    button.style.setProperty('--card-layer', buttons.length - position);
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

  if (work.detailMarkup) {
    const template = document.createElement('template');
    template.innerHTML = work.detailMarkup;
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
  reader.append(...works.map(caseArticle));
  mountChanjingSteps(reader);
  mountChanjingResult(reader);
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
theater.addEventListener('scroll', () => {
  if (phase !== 'viewing') return;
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
    crtScreen.style.setProperty('--screen-art', `url("${url}")`);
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
  readerButtons.forEach((mini, i) => {
    const isCurrent = works[i] === work;
    mini.setAttribute('aria-pressed', String(isCurrent));
    if (isCurrent && previewAnchor === mini) hidePreview();
  });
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
const aiMotionNotes = byId('ai-motion-notes');
const lines = [...intro.querySelectorAll('.story-line')];
intro.style.setProperty('--beats', lines.length);
const siteHeader = byId('site-header');
let currentLine = -1;
let displayedStoryLine = lines[0];
let storyFade = null;

const resumeDialog = byId('resume-dialog');
const aiPreview = byId('ai-preview');
const directoryPreview = byId('directory-preview');
const workflowPrd = byId('wf-prd');
const workflowAccess = byId('wf-access-dialog');
const readerModalIsOpen = () => resumeDialog.open || aiPreview.open || directoryPreview.open || workflowPrd.open || workflowAccess?.open;
let autoplay = !reduced.matches;
const doorStory = createRadioDoor({ pages, intro, shelf, reduced, lines, storyInterval: 1800,
  canAdvance: () => autoplay && !resumeDialog.open && !document.hidden && !pages.inert && phase === 'shelf',
  onArrive: () => {
    history.replaceState(null, '', '#projects');
    shelf.focus({ preventScroll: true });
    renderStory();
  }
});

const storyNext = byId('story-next');
const syncStoryKeyring = createStoryKeyring(storyNext);
storyNext.addEventListener('click', () => doorStory.next(currentLine));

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
window.addEventListener('resize', renderStory);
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
  hideAiSpotlight();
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
  aiCardIntroPlayed = false;
  playAiCardIntro();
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
const aiSpotlight = aiShowcase.querySelector('.ai-showcase-spotlight');
const aiCardGallery = aiShowcase.querySelector('.ai-showcase-cards');
const aiShowcaseCards = [...aiShowcase.querySelectorAll('.ai-showcase-card')];
const aiCardIntroThreshold = .72;
const aiCardExitThreshold = .22;
const aiCardIntroDuration = 1380;
let aiCardsInView = false;
let aiCardIntroPlayed = false;
let aiCardIntroFrame = 0;
let aiSpotlitCard = null;
new IntersectionObserver(([entry]) => {
  aiCardsInView = entry.intersectionRatio >= aiCardIntroThreshold;
  if (entry.intersectionRatio < aiCardExitThreshold) aiCardIntroPlayed = false;
  if (aiCardsInView) playAiCardIntro();
  else if (aiCardIntroFrame) hideAiSpotlight();
}, { root: theater, threshold: [aiCardExitThreshold, aiCardIntroThreshold] }).observe(aiCardGallery);

function setAiSpotlitCard(card) {
  if (card === aiSpotlitCard) return;
  aiSpotlitCard?.classList.remove('is-spotlit');
  card?.classList.add('is-spotlit');
  aiSpotlitCard = card;
}
function showAiSpotlight(x, y, card) {
  aiSpotlight.style.setProperty('--ai-spot-x', `${x}px`);
  aiSpotlight.style.setProperty('--ai-spot-y', `${y}px`);
  aiShowcase.classList.add('has-spotlight');
  setAiSpotlitCard(card);
}
function hideAiSpotlight() {
  cancelAnimationFrame(aiCardIntroFrame);
  aiCardIntroFrame = 0;
  aiShowcase.classList.remove('has-spotlight');
  setAiSpotlitCard(null);
}

function playAiCardIntro() {
  if (aiCardIntroPlayed || !aiCardsInView || reduced.matches || document.hidden
    || document.documentElement.dataset.siteMode !== 'overtime') return;
  const { left, right } = aiShowcase.getBoundingClientRect();
  const bounds = aiShowcaseCards.map(card => card.getBoundingClientRect())
    .filter(box => box.right > left && box.left < right);
  if (!bounds.length) return;
  aiCardIntroPlayed = true;
  const path = bounds.map(box => ({
    x: (Math.max(box.left, left) + Math.min(box.right, right)) / 2,
    y: box.top + box.height / 2,
  }));
  path.unshift({ x: Math.max(bounds[0].left - 20, left), y: path[0].y });
  path.push({ x: Math.min(bounds.at(-1).right + 20, right), y: path.at(-1).y });
  const startScrollTop = theater.scrollTop;
  let startTime;
  const animate = now => {
    startTime ??= now;
    const progress = (now - startTime) / aiCardIntroDuration;
    if (progress >= 1) {
      hideAiSpotlight();
      return;
    }
    const position = progress * (path.length - 1);
    const segment = Math.floor(position);
    const portion = position - segment;
    const from = path[segment], to = path[segment + 1];
    const x = from.x + (to.x - from.x) * portion;
    const y = from.y + (to.y - from.y) * portion + startScrollTop - theater.scrollTop;
    const card = document.elementFromPoint(x, y)?.closest('.ai-showcase-card') ?? null;
    showAiSpotlight(x, y, card);
    aiCardIntroFrame = requestAnimationFrame(animate);
  };
  aiCardIntroFrame = requestAnimationFrame(animate);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hideAiSpotlight();
  else playAiCardIntro();
});
reduced.addEventListener('change', () => {
  if (reduced.matches) hideAiSpotlight();
  else playAiCardIntro();
});

const aiPreviewArt = aiPreview.querySelector('.ai-preview-art');
const aiPreviewImage = aiPreviewArt.querySelector('img');
const aiPreviewLink = aiPreview.querySelector('.ai-preview-link');
function openAiPreview(card) {
  hideAiSpotlight();
  const practice = card.dataset.practice ? byId(card.dataset.practice) : null;
  const artwork = card.querySelector('template')?.content.querySelector('img') || card.querySelector('.ai-showcase-art img');
  const origin = card.querySelector('.ai-showcase-art').getBoundingClientRect();
  byId('ai-preview-title').textContent = card.getAttribute('aria-label');
  byId('ai-preview-description').textContent = card.dataset.summary || practice?.querySelector(':scope > p')?.textContent || '';
  aiPreviewImage.alt = artwork.alt;
  aiPreviewImage.src = artwork.getAttribute('src');
  aiPreviewImage.style.setProperty('--ai-preview-ratio', `${artwork.getAttribute('width')} / ${artwork.getAttribute('height')}`);
  aiPreviewLink.hidden = !practice;
  if (practice) aiPreviewLink.href = `#${practice.id}`;
  else aiPreviewLink.removeAttribute('href');
  card.focus({ preventScroll: true });
  aiPreview.showModal();
  aiPreview.scrollTop = 0;
  if (reduced.matches) return;
  const frame = aiPreviewArt.getBoundingClientRect();
  aiPreviewArt.animate([
    { transform: `translate(${origin.left - frame.left}px, ${origin.top - frame.top}px) scale(${origin.width / frame.width}, ${origin.height / frame.height})` },
    { transform: 'none' },
  ], { duration: 360, easing: 'cubic-bezier(.22,.75,.22,1)' });
}
aiPreview.addEventListener('close', () => {
  for (const animation of aiPreviewArt.getAnimations()) animation.cancel();
});
aiPreviewLink.onclick = event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  goToSection(aiPreviewLink.hash);
};
for (const card of aiShowcaseCards) {
  card.onclick = () => openAiPreview(card);
}
function moveAiSpotlight(event) {
  if (document.documentElement.dataset.siteMode !== 'overtime' || event.pointerType === 'touch') return;
  if (aiCardIntroFrame) hideAiSpotlight();
  showAiSpotlight(event.clientX, event.clientY, event.target.closest('.ai-showcase-card'));
}
function leaveAiSpotlight() {
  if (!aiCardIntroFrame) hideAiSpotlight();
}
aiShowcase.addEventListener('pointermove', moveAiSpotlight);
aiShowcase.addEventListener('pointerleave', leaveAiSpotlight);
aiShowcase.addEventListener('pointercancel', leaveAiSpotlight);
aiCardGallery.addEventListener('scroll', hideAiSpotlight, { passive: true });
window.addEventListener('blur', hideAiSpotlight);

const inviteFinale = byId('contact');
const cinema = byId('cinema');
let activeContact = null;
aiPreview.addEventListener('beforetoggle', event => {
  if (event.newState === 'open') activeContact?.close();
});
function bindContactCard(button) {
  const dialog = byId(button.getAttribute('aria-controls'));
  const anchor = button.parentElement;
  const content = byId('interview-contact-content').content.cloneNode(true);
  const phone = content.querySelector('.finale-contact-phone');
  const copyButton = content.querySelector('.finale-contact-copy');
  const copyLabel = copyButton.textContent;
  content.querySelector('h3').id = dialog.getAttribute('aria-labelledby');
  const surface = dialog.querySelector('.interview-contact-card') || dialog;
  surface.append(content);
  let pinned = false, leaveTimer;
  let copyAttempt = 0;

  function open() {
    clearTimeout(leaveTimer);
    if (!dialog.open) {
      activeContact?.close();
      window.PlayroomBadge?.close();
      hideModeTip();
      pinned = false;
      copyAttempt++;
      copyButton.textContent = copyLabel;
      activeContact = dialog;
      // A hover preview must leave keyboard focus on the current control.
      dialog.open = true;
      button.setAttribute('aria-expanded', 'true');
      if (dialog === resumeDialog) doorStory.wake();
    }
  }
  function dismiss(restoreFocus = false) {
    clearTimeout(leaveTimer);
    if (!dialog.open) return;
    if (restoreFocus && dialog.contains(document.activeElement)) button.focus({ preventScroll: true });
    dialog.close();
  }
  function pin() {
    open();
    pinned = true;
  }
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    if (activeContact === dialog) activeContact = null;
    button.setAttribute('aria-expanded', 'false');
    if (dialog === resumeDialog) doorStory.wake();
  });
  button.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') open(); });
  button.addEventListener('focus', () => { if (button.matches(':focus-visible')) open(); });
  button.addEventListener('click', () => {
    if (dialog.open && pinned) { dismiss(); return; }
    pin();
  });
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
  return pin;
}
bindContactCard(byId('nav-resume'));
const pinFinaleContact = bindContactCard(byId('finale-resume'));
const aiAnchors = new Set([
  '#ai', '#cinema', '#contact',
  ...aiShowcaseCards.filter(card => card.dataset.practice).map(card => `#${card.dataset.practice}`),
]);
const aiAnchorRedirects = new Map([
  ['#ai-cover', '#ai-prototype'],
  ['#ai-vue', '#ai'],
  ['#ai-skills', '#ai'],
]);
const readerScreens = [aiShowcase, cinema];
let lastReaderStop = theater.scrollTop;
function alignReaderScreen() {
  const previousStop = lastReaderStop;
  const currentStop = theater.scrollTop;
  lastReaderStop = currentStop;
  if (phase !== 'viewing' || aiPage.hidden) return;

  const nearby = Math.min(96, theater.clientHeight * .14);
  for (const screen of readerScreens) {
    const top = screen.offsetTop;
    if (screen === cinema && currentStop > top) continue;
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
  const stage = cinema.querySelector('.cinema-stage');
  const film = stage.querySelector('video');
  const cue = stage.querySelector('.cinema-cue');
  const card = byId('finale-contact-card');
  let progress = 0;
  let nearby = false;
  let pendingFrame = 0;
  let filmRequested = false;

  async function loadFilm() {
    if (filmRequested) return;
    filmRequested = true;
    const src = film.dataset.src;
    film.preload = 'auto';
    if (location.protocol === 'file:' || src.startsWith('data:')) {
      film.src = src;
      return;
    }
    // A complete local blob stays seekable on static hosts that ignore HTTP Range.
    try {
      const response = await fetch(src);
      if (!response.ok) throw new Error('Film unavailable');
      film.src = URL.createObjectURL(await response.blob());
    } catch {
      // The poster and closed still can carry the scroll transition by themselves.
      schedule();
    }
  }
  function seekFilm() {
    if (reduced.matches || film.error || film.seeking || !Number.isFinite(film.duration)
        || !film.seekable.length || film.seekable.end(0) === 0) return;
    // The last decoded frame is the closed curtain. The rest of the stroke reveals the credits.
    const lastFrame = Math.round(film.duration * 30) - 1;
    const time = Math.round(Math.min(progress / .78, 1) * lastFrame) / 30;
    if (Math.abs(film.currentTime - time) > .012) film.currentTime = time;
  }

  function render(openCard = false) {
    const room = theater.getBoundingClientRect();
    const scene = cinema.getBoundingClientRect();
    const reading = phase === 'viewing' && !theater.hidden && !theater.inert && !aiPage.hidden;
    const visible = reading && scene.top < room.bottom && scene.bottom > room.top;
    const travel = cinema.offsetHeight - stage.offsetHeight;
    const distance = room.top - scene.top;
    progress = travel > 0 ? Math.max(0, Math.min(1, (distance + .5) / travel)) : Number(distance >= -1);
    if (distance < 1 && travel > 0) progress = 0;
    document.body.toggleAttribute('data-cinema-view', visible && distance > -room.height * .3);
    const credits = reduced.matches ? Number(progress >= 1) : recapEase(progress, .76, 1);
    stage.style.setProperty('--credits', credits);
    stage.style.setProperty('--cue-opacity', 1 - recapEase(progress, .38, .74));
    // The still also covers direct links and browsers that cannot decode or seek the film.
    stage.style.setProperty('--closed', film.readyState < 2 || film.error ? progress : Number(progress >= .78));
    if (visible && !reduced.matches && progress < 1) loadFilm();
    if (visible) seekFilm();
    const revealed = visible && credits > .01;
    const arriving = revealed && inviteFinale.inert;
    const departing = !revealed && !inviteFinale.inert;
    const focusedCue = document.activeElement === cue;
    const focusedCredits = inviteFinale.contains(document.activeElement);
    cue.disabled = credits > 0 || reduced.matches;
    inviteFinale.inert = !revealed;
    if (arriving || departing) syncFinaleMotion();
    if (arriving || (openCard && revealed)) pinFinaleContact();
    if (!revealed && card.open) card.close();
    if (arriving && focusedCue) inviteFinale.focus({ preventScroll: true });
    if (!revealed && focusedCredits && visible) cinema.focus({ preventScroll: true });
    if (visible && progress === 1 && aiAnchors.has(location.hash) && location.hash !== '#contact') {
      history.replaceState(history.state, '', '#contact');
    } else if (visible && progress < .76 && location.hash === '#contact') {
      history.replaceState(history.state, '', '#cinema');
    }
  }
  function schedule() {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(() => { pendingFrame = 0; render(); });
  }
  function enter(credits) {
    const top = theater.scrollTop + cinema.getBoundingClientRect().top - theater.getBoundingClientRect().top;
    const end = credits || reduced.matches;
    theater.scrollTo({ top: top + (end ? cinema.offsetHeight - stage.offsetHeight : 0), behavior: 'instant' });
    render(end);
    (end ? inviteFinale : cinema).focus({ preventScroll: true });
  }

  new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    schedule();
  }, { root: theater }).observe(cinema);
  theater.addEventListener('scroll', () => { if (nearby) schedule(); }, { passive: true });
  new ResizeObserver(schedule).observe(stage);
  new MutationObserver(schedule).observe(theater, { attributes: true, attributeFilter: ['hidden', 'inert'] });
  reduced.addEventListener('change', schedule);
  film.addEventListener('loadeddata', schedule);
  film.addEventListener('seeked', seekFilm);
  film.addEventListener('error', schedule);
  cue.addEventListener('click', () => enter(true));
  return enter;
}
const enterCinema = mountCinema();

const finaleArt = inviteFinale.querySelector('.invite-finale-art');
const finaleLineup = finaleArt.querySelector('.invite-finale-lineup');
const finaleFilm = new Image();
let finaleFilmReady = false;

function syncFinaleMotion() {
  const play = !inviteFinale.inert && finaleArt.classList.contains('has-arrived') && !reduced.matches && !document.hidden;
  if (play && !finaleFilm.src) finaleFilm.src = finaleLineup.dataset.src;
  finaleLineup.classList.toggle('is-playing', play && finaleFilmReady);
}
finaleFilm.addEventListener('load', () => {
  finaleLineup.style.setProperty('--scene-film', 'url("' + finaleFilm.src + '")');
  finaleFilmReady = true;
  syncFinaleMotion();
});
for (const image of finaleLineup.querySelectorAll('img')) {
  const cast = image.parentElement.querySelector('.finale-cast');
  function syncSilhouette() {
    cast.style.setProperty('--silhouette', 'url("' + image.currentSrc + '")');
  }
  image.addEventListener('load', syncSilhouette);
  if (image.complete && image.naturalWidth) syncSilhouette();
}
reduced.addEventListener('change', syncFinaleMotion);
document.addEventListener('visibilitychange', syncFinaleMotion);

let activeFinaleCharacter = null;
function showFinaleCharacter(character) {
  if (activeFinaleCharacter === character) return;
  activeFinaleCharacter?.setAttribute('aria-expanded', 'false');
  activeFinaleCharacter = character;
  character?.setAttribute('aria-expanded', 'true');
}
for (const character of finaleArt.querySelectorAll('.finale-character')) {
  character.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') showFinaleCharacter(character);
  });
  character.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch' && activeFinaleCharacter === character) {
      showFinaleCharacter(finaleArt.querySelector('.finale-character:focus-visible'));
    }
  });
  character.addEventListener('focus', () => {
    if (character.matches(':focus-visible')) showFinaleCharacter(character);
  });
  character.addEventListener('blur', () => {
    if (activeFinaleCharacter === character) showFinaleCharacter(null);
  });
  character.addEventListener('click', () => {
    showFinaleCharacter(activeFinaleCharacter === character ? null : character);
  });
}
document.addEventListener('pointerdown', event => {
  if (activeFinaleCharacter && !event.target.closest('.finale-character')) showFinaleCharacter(null);
});

const finaleEntranceThreshold = .66;
new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.intersectionRatio >= finaleEntranceThreshold) finaleArt.classList.add('has-arrived');
    else if (!entry.isIntersecting) {
      finaleArt.classList.remove('has-arrived');
      showFinaleCharacter(null);
    }
  }
  syncFinaleMotion();
}, { root: theater, threshold: [0, finaleEntranceThreshold] }).observe(finaleArt);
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
}
function updateReadingChapter() {
  const inAI = theater.scrollTop >= aiPage.offsetTop - 1;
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
  navProjects.setAttribute('aria-expanded', String(expanded));
  directoryToggle.setAttribute('aria-expanded', String(expanded));
  pages.inert = expanded;
  if (phase === 'viewing') theater.inert = expanded;
}

function openNavDirectory(focus = false) {
  clearTimeout(directoryTimer);
  if (readerModalIsOpen()) return;
  if (projectDirectory.isOpen) {
    if (focus) byId('directory-scroll').focus({ preventScroll: true });
    return;
  }
  focusBeforeDirectory = document.activeElement;
  transientDirectory = true;
  hidePreview();
  setDirectoryExpanded(true);
  projectDirectory.show(undefined, { focus });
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
  if (restoreFocus || focusInPanel) navProjects.focus({ preventScroll: true });
  else if (document.activeElement === document.body) focusBeforeDirectory?.focus({ preventScroll: true });
}

function syncSection({ directoryFromComputer = false } = {}) {
  activeContact?.close();
  clearTimeout(directoryTimer);
  hideAiSpotlight();
  if (aiPreview.open) aiPreview.close();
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
  if (!returningToNav && hash === '#about' && phase === 'shelf' && shelfIsOpen() && doorStory.returnHome(() => {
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
      theater.scrollTop = aiPage.offsetTop - theater.clientHeight;
      if (openingReader) {
        reader.focus({ preventScroll: true });
        announce('已回到' + works.at(-1).title + '末尾');
      }
    } else if (hash === '#cinema' || hash === '#contact') {
      enterCinema(hash === '#contact');
    } else {
      const destination = byId(hash.slice(1));
      destination.scrollIntoView({ block: 'start' });
      destination.focus({ preventScroll: true });
    }
    if (returningToNav && directoryNavOrigin.readerTop != null) theater.scrollTop = directoryNavOrigin.readerTop;
    updateReadingChapter();
    if (hash === '#ai') {
      aiCardIntroPlayed = false;
      playAiCardIntro();
    }
  } else if (returningToNav) {
    pages.scrollTop = directoryNavOrigin.scrollTop;
  } else if (hash === '#projects' || hash === '#about' || hash === '#home' || !hash) {
    pages.scrollTop = hash === '#projects' ? shelf.offsetTop : 0;
    if (hash === '#home') intro.focus({ preventScroll: true });
  }
  doorStory.positionChanged();
  renderStory();
}
function goToSection(hash, state = null) {
  if (location.hash !== hash) history.pushState(state, '', hash);
  syncSection();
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

const insideDirectoryMenu = node => node instanceof Node && (projectTab.contains(node) || directoryPanel.contains(node));
projectTab.addEventListener('pointerenter', event => {
  if (event.pointerType === 'touch') return;
  clearTimeout(directoryTimer);
  if (!projectDirectory.isOpen) directoryTimer = setTimeout(openNavDirectory, 90);
});
directoryPanel.addEventListener('pointerenter', () => clearTimeout(directoryTimer));
for (const region of [projectTab, directoryPanel]) {
  region.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch' || insideDirectoryMenu(event.relatedTarget)) return;
    clearTimeout(directoryTimer);
    if (projectDirectory.isOpen) directoryTimer = setTimeout(() => dismissDirectory(false), 170);
  });
}
document.addEventListener('focusin', event => {
  if (transientDirectory && !insideDirectoryMenu(event.target)) dismissNavDirectory();
});
navProjects.addEventListener('keydown', event => {
  if (event.key !== 'ArrowDown') return;
  event.preventDefault();
  openNavDirectory(true);
});
directoryToggle.onclick = event => {
  if (projectDirectory.isOpen) dismissDirectory();
  else openNavDirectory(event.detail === 0);
};
window.addEventListener('hashchange', syncSection);
byId('nav-about').onclick = () => goToSection('#about');
navProjects.onclick = () => goToSection('#projects');
byId('nav-ai').onclick = () => goToSection('#ai');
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
let holdUpwardWheel = false;
window.addEventListener('wheel', event => {
  if (projectDirectory.isOpen || readerModalIsOpen() || event.ctrlKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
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
      if (!pendingInsert && freshGesture) {
        pendingInsert = true;
        insert(works[0], cartridgeButtons[0]).finally(() => { pendingInsert = false; });
      }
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
let lastTouchY = 0, coverTouch = null, shelfTouch = null, touchZoom = false;
window.addEventListener('touchstart', event => {
  if (projectDirectory.isOpen || event.target.closest('.header-actions')) return;
  const touch = event.touches[0];
  lastTouchY = touch.clientY;
  shelfTouch = phase === 'shelf' && shelfIsOpen() && stage.scrollTop <= 1 && event.touches.length === 1
    ? { x: touch.clientX, y: touch.clientY } : null;
  coverTouch = event.touches.length === 1 && atFirstCover() ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });
window.addEventListener('touchmove', event => {
  if (projectDirectory.isOpen || event.target.closest('.header-actions') || event.touches.length !== 1 || readerModalIsOpen()) return;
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
    if (phase === 'ready') {
      touchZoom = true;
      zoomFromScroll(distance / 300, 300);
    } else {
      theater.scrollTop += distance;
    }
    lastTouchY = touch.clientY;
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
  if (e.key === 'Escape') {
    if (activeFinaleCharacter) {
      showFinaleCharacter(null);
      e.preventDefault();
      return;
    }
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
