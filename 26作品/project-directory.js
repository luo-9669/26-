function createProjectDirectory({ works, assetUrl, screen, currentCoverSurface, reducedMotion, onCategoryChange, onChoose, onPreviewClose, onExit }) {
  const root = document.getElementById('project-directory');
  const scroll = document.getElementById('directory-scroll');
  const categories = document.getElementById('directory-categories');
  const projects = document.getElementById('directory-projects');
  const rail = projects.querySelector('.directory-rail');
  const selection = document.getElementById('directory-selection');
  const stops = root.querySelector('.directory-stops');
  const preview = document.getElementById('directory-preview');
  const previewTitle = document.getElementById('directory-preview-title');
  const previewImage = preview.querySelector('img');
  root.querySelector('#directory-back').addEventListener('click', () => onExit());
  const route = '#project-directory';
  const art = 'assets/project-directory/art/';
  const forThemes = (...themes) => works.filter(work => themes.includes(work.theme));
  function galleryItems(category) {
    const cards = document.querySelectorAll(`#ai-showcase [data-directory-category="${category}"]`);
    return Array.from(cards, card => {
      const phonePage = category === 'aigc-h5' ? card.querySelector('template')?.content.querySelector('img') : null;
      return {
        title: card.getAttribute('aria-label'),
        cover: card.querySelector('.ai-showcase-art img').getAttribute('src'),
        deviceScreen: phonePage?.getAttribute('src'),
      };
    });
  }

  const entries = [
    { name: '蝉镜AI', slug: 'chanjing', items: forThemes('app', 'studio') },
    { name: 'JOGGAI', slug: 'jogg', items: forThemes('jogg') },
    { name: '蝉圈圈', slug: 'chanquanquan', items: forThemes('circle') },
    { name: 'Podcastor', slug: 'podcastor', device: 'laptop', items: [
      { title: 'Podcastor 视频播客首页', cover: art + 'podcastor-home.webp' },
    ] },
    { name: 'AIGC H5', slug: 'aigc-h5', device: 'phone', displayOnly: true, items: galleryItems('aigc-h5') },
    { name: 'IP 设计', slug: 'ip-design', device: 'laptop', displayOnly: true, items: galleryItems('ip-design') },
  ].filter(entry => entry.items.length > 0);
  const compact = matchMedia('(max-width: 700px) and (orientation: portrait)');
  const steps = [];
  const scenes = [];
  const remembered = [];
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const mix = (a, b, fraction) => a + (b - a) * fraction;

  // Zero is the featured position. An offset of -1 places a card at the far stop.
  const slots = [
    { name: 'above',    arc: -1.40, scale: .34, phoneScale: .47, opacity: 0 },
    { name: 'far',      arc: -1,    scale: .46, phoneScale: .61, opacity: .10 },
    { name: 'higher',   arc: -.70,  scale: .51, phoneScale: .67, opacity: .30 },
    { name: 'near',     arc: -.41,  scale: .58, phoneScale: .75, opacity: .64 },
    { name: 'featured', arc: 0,     scale: 1,   phoneScale: 1,   opacity: 1 },
    { name: 'lower',    arc: .41,   scale: .58, phoneScale: .75, opacity: .58 },
    { name: 'below',    arc: .94,   scale: .46, phoneScale: .55, opacity: 0 },
  ];
  const featuredSlot = slots.findIndex(slot => slot.name === 'featured');
  let current = -1;
  let position = -1;
  let target = null;
  let drag = null;
  let suppressClick = false;
  let lastWheelTime = -Infinity, lastWheelStep = -Infinity;
  let wheelDirection = 0, wheelDistance = 0, wheelPeak = 0;
  let previewTrigger, directoryMotion, previewMotion;
  let restoreSelectionFocus = false;
  const expandedFrame = { transform: 'translate(0px, 0px) scale(1)', clipPath: 'inset(0px 0px round 0px)' };
  const foldedFrame = { transform: 'none', clipPath: 'inset(0px 0px 100% 0px round 0px)' };

  function playScreenMotion(surface, opening, currentFrame = expandedFrame) {
    if (reducedMotion.matches) return null;
    const origin = surface === preview ? currentCoverSurface() : screen;
    const source = origin.getBoundingClientRect();
    const bounds = surface.getBoundingClientRect();
    if (!source.width || !source.height || !bounds.width || !bounds.height ||
        source.bottom <= 0 || source.top >= innerHeight) return null;

    // Fit the live page to its starting surface and crop the excess at its edges.
    const scale = Math.max(source.width / bounds.width, source.height / bounds.height);
    const clipX = Math.max(0, (bounds.width - source.width / scale) / 2);
    const clipY = Math.max(0, (bounds.height - source.height / scale) / 2);
    const x = source.left - bounds.left - clipX * scale;
    const y = source.top - bounds.top - clipY * scale;
    const radius = origin === screen ? Math.min(source.width, source.height) * .06 / scale : 0;
    const screenFrame = {
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
      clipPath: `inset(${clipY}px ${clipX}px round ${radius}px)`,
    };
    const frames = opening ? [screenFrame, expandedFrame] : [currentFrame, screenFrame];
    return surface.animate(frames.map(frame => ({ ...frame, transformOrigin: 'top left' })), {
      duration: opening ? 420 : 300,
      easing: opening ? 'cubic-bezier(.32, .11, .28, 1)' : 'cubic-bezier(.45, 0, .3, 1)',
      fill: 'both',
    });
  }

  function animateDirectory(opening, transition, currentFrame) {
    let motion;
    if (transition === 'computer') {
      motion = playScreenMotion(root, opening, currentFrame);
    } else if (transition === 'dropdown' && !reducedMotion.matches) {
      const start = currentFrame ?? (opening ? foldedFrame : expandedFrame);
      // Reveal the artwork inside a stationary pointer target.
      motion = scroll.animate([start, opening ? expandedFrame : foldedFrame], {
        duration: opening ? 280 : 170, easing: 'cubic-bezier(.22,.68,.2,1)', fill: 'both',
      });
    }
    if (!motion) {
      if (!opening) root.hidden = true;
      return;
    }
    directoryMotion = motion;
    motion.finished.then(() => {
      if (directoryMotion !== motion) return;
      if (!opening) root.hidden = true;
      directoryMotion = null;
      motion.cancel();
    }, () => {});
  }

  function cancelDirectoryMotion() {
    if (!directoryMotion) return;
    const { transform, clipPath } = getComputedStyle(directoryMotion.effect.target);
    directoryMotion.cancel();
    directoryMotion = null;
    return { transform, clipPath };
  }

  function picture(file) {
    const image = new Image();
    image.alt = '';
    image.decoding = 'async';
    image.loading = 'lazy';
    image.setAttribute('data-placeholder', '');
    image.draggable = false;
    image.src = assetUrl(file);
    return image;
  }

  function openPreview(item, trigger) {
    if (preview.open) return;
    previewTrigger = trigger;
    previewTitle.textContent = item.title;
    previewImage.src = assetUrl(item.cover);
    previewImage.alt = item.title;
    preview.showModal();
    const motion = previewMotion = playScreenMotion(preview, true);
    if (motion) motion.finished.then(() => {
      if (previewMotion !== motion) return;
      previewMotion = null;
      motion.cancel();
    }, () => {});
  }

  function restorePreviewFocus() {
    if (!previewTrigger) return;
    previewMotion?.cancel();
    previewMotion = null;
    const trigger = previewTrigger;
    previewTrigger = null;
    onPreviewClose();
    if (!root.hidden && !root.inert) trigger.focus({ preventScroll: true });
  }

  function dismissPreview(event) {
    event.preventDefault();
    preview.close();
    restorePreviewFocus();
  }
  preview.addEventListener('close', restorePreviewFocus);
  preview.addEventListener('cancel', dismissPreview);
  preview.querySelector('form').addEventListener('submit', dismissPreview);

  function projectName(item) {
    return item.group ? item.group + ' · ' + item.title : item.title;
  }

  function projectCard(item, index, displayOnly) {
    const card = document.createElement(displayOnly ? 'div' : item.id ? 'a' : 'button');
    card.className = 'directory-card';
    card.draggable = false;
    if (displayOnly) {
      card.classList.add('directory-card-display');
      card.setAttribute('aria-hidden', 'true');
    } else {
      const name = projectName(item);
      card.setAttribute('aria-label', '查看 ' + name);
      card.title = name;
      card.tabIndex = -1;
      if (item.id) {
        card.href = '#recap/' + item.id;
      } else {
        card.type = 'button';
        card.setAttribute('aria-haspopup', 'dialog');
      }
      card.addEventListener('click', event => {
        if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        chooseCard(index);
      });
    }

    if (!item.front) card.classList.add('directory-card-print');
    card.append(picture(item.front ?? item.cover));
    return card;
  }

  function chooseCard(index) {
    const { category, item, card, displayOnly } = steps[index];
    if (displayOnly) return;
    const categoryHash = hashFor(category);
    remembered[category] = index;
    restoreSelectionFocus = true;
    onCategoryChange(categoryHash);
    onChoose(item, card, categoryHash);
  }

  function screenSurface(scene, device) {
    if (device === 'art') return scene;
    const model = document.createElement('div');
    model.className = 'directory-model directory-' + device;
    const frame = picture(art + (device === 'phone' ? 'chanjing-phone.webp' : 'jogg-laptop.webp'));
    model.append(frame);
    let face = model;
    if (device === 'laptop') {
      face = document.createElement('div');
      face.className = 'directory-laptop-lid';
      face.append(frame.cloneNode());
      model.append(face);
    }
    const surface = document.createElement('div');
    surface.className = 'directory-device-screen';
    face.append(surface);
    scene.append(model);
    return surface;
  }

  for (const [category, entry] of entries.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = entry.name;
    button.setAttribute('aria-controls', 'directory-' + entry.slug);
    button.onclick = () => jumpTo(remembered[category]);
    categories.append(button);

    const panel = document.createElement('section');
    panel.id = 'directory-' + entry.slug;
    panel.className = 'directory-panel';
    panel.dataset.category = entry.slug;
    panel.setAttribute('aria-label', entry.name + '项目');
    panel.inert = true;
    projects.insertBefore(panel, rail);

    remembered.push(steps.length);
    let scene, surface;
    for (const item of entry.items) {
      const viewport = item.demo ?? item.visuals?.[0];
      const device = item.device ?? entry.device ?? (viewport?.width < viewport?.height ? 'phone' : 'laptop');
      // Adjacent projects on the same hardware share the frame and switch only its screen.
      if (scene?.dataset.device !== device) {
        scene = document.createElement('div');
        scene.className = 'directory-scene';
        scene.dataset.device = device;
        if (!entry.displayOnly) scene.setAttribute('aria-hidden', 'true');
        surface = screenSurface(scene, device);
        panel.append(scene);
        scenes.push(scene);
      }
      const image = picture(item.deviceScreen ?? item.visuals?.[0]?.file ?? item.cover);
      image.hidden = surface.childElementCount > 0;
      if (entry.displayOnly) image.alt = projectName(item);
      surface.append(image);
      const index = steps.length;
      const card = projectCard(item, index, entry.displayOnly);
      rail.append(card);
      steps.push({ category, item, card, image, sceneIndex: scenes.length - 1, displayOnly: entry.displayOnly });
      stops.append(document.createElement('div'));
    }
  }

  function hashFor(index) {
    return index === 0 ? route : route + '/' + entries[index].slug;
  }

  function indexForHash(hash) {
    if (hash === route) return 0;
    if (!hash.startsWith(route + '/')) return -1;
    return entries.findIndex(entry => route + '/' + entry.slug === hash);
  }

  function selectStep(index) {
    if (index === current) return;
    const previous = steps[current];
    const { category, item, card, sceneIndex, displayOnly } = steps[index];
    const focusCard = rail.contains(document.activeElement);
    if (previous && !previous.displayOnly) previous.card.tabIndex = -1;
    current = index;
    remembered[category] = index;
    const name = projectName(item);
    if (!displayOnly) card.tabIndex = 0;
    for (const step of steps.slice(Math.max(0, index - 1), index + 2)) step.image.loading = 'eager';
    if (previous?.category !== category) {
      if (previous) {
        categories.children[previous.category].removeAttribute('aria-current');
        scenes[previous.sceneIndex].parentElement.inert = true;
      }
      categories.children[category].setAttribute('aria-current', 'true');
      scenes[sceneIndex].parentElement.inert = false;
      onCategoryChange(hashFor(category));
    }
    selection.textContent = entries[category].name + '，' + name;
    if (focusCard) (displayOnly ? scroll : card).focus({ preventScroll: true });
  }

  function drawRail(at) {
    const width = rail.clientWidth, height = rail.clientHeight;
    if (!width || !height) return;
    const phone = compact.matches;
    const artWidth = Math.min(width, height * 1440 / 932);
    const featuredX = width - (phone ? width * .18 : artWidth * .12);
    const centerY = height * (phone ? .64 : .62);
    // Fit one circle through the featured center and the far card, above and to its right.
    const rise = height * (phone ? .52 : .55);
    const bend = phone ? width * .055 : artWidth * .05;
    const radius = (rise * rise + bend * bend) / (2 * bend);
    const centerX = featuredX + radius;
    const farAngle = 2 * Math.atan2(bend, rise);
    const scaleKey = phone ? 'phoneScale' : 'scale';

    for (const [index, { card }] of steps.entries()) {
      const slot = featuredSlot + index - at;
      card.hidden = slot <= 0 || slot >= slots.length - 1;
      if (card.hidden) {
        card.removeAttribute('data-position');
        continue;
      }
      const start = Math.floor(slot);
      const from = slots[start], to = slots[start + 1];
      const fraction = slot - start;
      const angle = mix(from.arc, to.arc, fraction) * farAngle;
      const x = centerX - radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      const tilt = -6.13 - .36 * angle * 180 / Math.PI;
      const scale = mix(from[scaleKey], to[scaleKey], fraction);
      const opacity = mix(from.opacity, to.opacity, fraction);
      card.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${tilt}deg) scale(${scale})`;
      card.style.setProperty('--card-opacity', opacity);
      card.dataset.position = slots[featuredSlot + index - Math.round(at)]?.name ?? '';
    }
  }

  function showScreen({ image }) {
    if (!image.hidden) return;
    image.parentElement.querySelector('img:not([hidden])').hidden = true;
    image.hidden = false;
  }

  function paint(at, force = false) {
    at = clamp(at, 0, steps.length - 1);
    if (!force && Math.abs(at - position) < .0001) return;
    position = at;
    const featured = Math.round(at);
    const rendered = reducedMotion.matches ? featured : at;
    drawRail(rendered);
    const first = steps[Math.floor(rendered)], next = steps[Math.ceil(rendered)];
    if (first.sceneIndex === next.sceneIndex) {
      showScreen(steps[featured]);
    } else {
      showScreen(first);
      showScreen(next);
    }
    const sceneAt = mix(first.sceneIndex, next.sceneIndex, rendered % 1);
    for (const [index, scene] of scenes.entries()) {
      const depth = clamp(index - sceneAt, -1, 1);
      if (!force && Number(scene.dataset.depth) === depth) continue;
      scene.getAnimations().forEach(animation => animation.cancel());
      scene.dataset.depth = depth;
      scene.style.setProperty('--depth', depth);
      const distance = Math.abs(depth);
      const fade = Math.max(0, 1 - distance / (depth < 0 ? .70 : .90));
      scene.style.opacity = reducedMotion.matches ? 1 - distance : fade * fade * (3 - 2 * fade);
      if (scene.dataset.device === 'laptop') scene.toggleAttribute('data-laptop-visible', fade > 0);
    }
    selectStep(featured);
  }

  function stopSpacing() {
    return stops.lastElementChild.offsetTop / (steps.length - 1) || 1;
  }

  function seek(index, smooth = true) {
    index = clamp(index, 0, steps.length - 1);
    const animate = smooth && !reducedMotion.matches;
    target = index;
    scroll.scrollTo({ top: stops.children[index].offsetTop, behavior: animate ? 'smooth' : 'instant' });
    if (!animate) paint(index, true);
  }

  // Menu shortcuts cut directly to their category. Only the two chosen scenes participate.
  function jumpTo(index) {
    const before = steps[current]?.sceneIndex;
    const after = steps[index].sceneIndex;
    const changed = before != null && before !== after;
    const figures = changed ? [scenes[before], scenes[after]] : [];
    const frame = scene => {
      const style = getComputedStyle(scene);
      return { transform: style.transform, opacity: style.opacity };
    };
    const start = figures.map(frame);
    seek(index, false);
    for (const [i, scene] of figures.entries()) {
      scene.animate([start[i], frame(scene)], { duration: reducedMotion.matches ? 100 : 350, easing: 'cubic-bezier(.23,.72,.28,1)' });
    }
  }

  function advance(direction) {
    seek((target ?? current) + direction);
  }

  scroll.addEventListener('scroll', () => {
    if (root.hidden || root.inert) return;
    const at = scroll.scrollTop / stopSpacing();
    // Native scroll positions can be fractional or rounded differently across browsers.
    const snapped = Math.abs(at - Math.round(at)) < .008;
    paint(snapped ? Math.round(at) : at);
    if (snapped && Math.round(at) === target) target = null;
  }, { passive: true });

  function onDirectoryWheel(event) {
    if (root.hidden || root.inert) return;
    if (event.ctrlKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    const direction = Math.sign(event.deltaY);
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroll.clientHeight : 1;
    const distance = Math.abs(event.deltaY) * unit;
    const time = event.timeStamp;
    if (time - lastWheelTime > 115 || direction !== wheelDirection) {
      wheelDistance = wheelPeak = 0;
      lastWheelStep = -Infinity;
    }
    wheelDirection = direction;
    lastWheelTime = time;
    wheelPeak = Math.max(wheelPeak, distance);
    // Accept sustained turns, but do not treat a trackpad's decaying tail as a new turn.
    if (time - lastWheelStep < 185 || (Number.isFinite(lastWheelStep) && distance < wheelPeak * .55)) return;
    wheelDistance += distance;
    if (wheelDistance >= 18) {
      wheelDistance = 0;
      lastWheelStep = time;
      advance(direction);
    }
  }
  scroll.addEventListener('wheel', onDirectoryWheel, { passive: false });

  function endDrag() {
    const gesture = drag;
    drag = null;
    scroll.removeAttribute('data-dragging');
    if (gesture && scroll.hasPointerCapture(gesture.pointer)) scroll.releasePointerCapture(gesture.pointer);
    return gesture;
  }

  scroll.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    suppressClick = false;
    if (event.pointerType === 'mouse' && !rail.contains(event.target)) return;
    target = null;
    drag = { pointer: event.pointerId, y: event.clientY, x: event.clientX, index: current, spacing: stopSpacing(), moved: false };
  });
  window.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.pointer) return;
    const delta = drag.y - event.clientY;
    if (!drag.moved) {
      if (Math.abs(delta) < 7 || Math.abs(delta) <= Math.abs(event.clientX - drag.x)) return;
      drag.moved = suppressClick = true;
      target = null;
      scroll.setPointerCapture(event.pointerId);
      scroll.setAttribute('data-dragging', '');
    }
    const offset = clamp(delta / drag.spacing, -1, 1);
    scroll.scrollTo({ top: (drag.index + offset) * drag.spacing, behavior: 'instant' });
    paint(drag.index + offset);
  }, { passive: true });
  window.addEventListener('pointerup', event => {
    if (event.pointerId !== drag?.pointer) return;
    const gesture = endDrag();
    if (!gesture.moved) return;
    const delta = gesture.y - event.clientY;
    seek(gesture.index + (Math.abs(delta) >= 24 ? Math.sign(delta) : 0));
  });
  function abortDrag(event) {
    if (event.pointerId !== drag?.pointer) return;
    endDrag();
    seek(current);
  }
  scroll.addEventListener('lostpointercapture', event => {
    if (event.target === scroll) abortDrag(event);
  });
  window.addEventListener('pointercancel', abortDrag);
  scroll.addEventListener('click', event => {
    if (!suppressClick || !event.detail) return;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });

  const keyOffsets = new Map([['ArrowUp', -1], ['ArrowLeft', -1], ['PageUp', -1], ['ArrowDown', 1], ['ArrowRight', 1], ['PageDown', 1]]);
  window.addEventListener('keydown', event => {
    if (root.hidden || root.inert || preview.open || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'Escape') onExit();
    else if (keyOffsets.has(event.key)) advance(keyOffsets.get(event.key));
    else if (event.key === 'Home') jumpTo(0);
    else if (event.key === 'End') jumpTo(steps.length - 1);
    else if (event.key === 'Enter' && (event.target === scroll || event.target === document.body)) chooseCard(current);
    else return;
    event.preventDefault();
  });

  reducedMotion.addEventListener('change', () => { if (!root.hidden && !root.inert) paint(position, true); });
  window.addEventListener('resize', () => {
    if (root.hidden || root.inert) return;
    seek(target ?? current, false);
  });

  return {
    indexForHash,
    openPreview,
    get isOpen() { return !root.hidden && !root.inert; },
    show(index = steps[current]?.category ?? 0, { transition = 'dropdown', focus = true } = {}) {
      const entering = root.hidden || root.inert;
      const currentFrame = entering ? cancelDirectoryMotion() : undefined;
      if (entering) {
        root.querySelector('[data-departing]')?.removeAttribute('data-departing');
      }
      root.hidden = false;
      root.inert = false;
      seek(remembered[index], false);
      if (entering) {
        lastWheelTime = -Infinity;
        animateDirectory(true, transition, currentFrame);
      }
      if (focus) (restoreSelectionFocus ? steps[current].card : scroll).focus({ preventScroll: true });
      restoreSelectionFocus = false;
    },
    hide(transition = 'none') {
      endDrag();
      target = null;
      const currentFrame = cancelDirectoryMotion();
      root.inert = true;
      if (!root.hidden) animateDirectory(false, transition, currentFrame);
    },
  };
}
