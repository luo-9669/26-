function mountCardSpotlight(showcase, list, cards, theater, reduced, preview) {
  const aiSpotlight = showcase.querySelector('.ai-showcase-spotlight');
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
  }, { root: theater, threshold: [aiCardExitThreshold, aiCardIntroThreshold] }).observe(list);

  function setAiSpotlitCard(card) {
    if (card === aiSpotlitCard) return;
    aiSpotlitCard?.classList.remove('is-spotlit');
    card?.classList.add('is-spotlit');
    aiSpotlitCard = card;
  }
  function showAiSpotlight(x, y, card) {
    aiSpotlight.style.setProperty('--ai-spot-x', `${x}px`);
    aiSpotlight.style.setProperty('--ai-spot-y', `${y}px`);
    showcase.classList.add('has-spotlight');
    setAiSpotlitCard(card);
  }
  function hideAiSpotlight() {
    cancelAnimationFrame(aiCardIntroFrame);
    aiCardIntroFrame = 0;
    showcase.classList.remove('has-spotlight');
    setAiSpotlitCard(null);
  }

  function playAiCardIntro() {
    if (aiCardIntroPlayed || !aiCardsInView || showcase.inert || reduced.matches || document.hidden || preview.open
      || document.documentElement.dataset.siteMode !== 'overtime') return;
    const { left, right, top } = showcase.getBoundingClientRect();
    const bounds = cards.map(card => card.getBoundingClientRect())
      .filter(box => box.right > left && box.left < right);
    if (!bounds.length) return;
    aiCardIntroPlayed = true;
    const path = bounds.map(box => ({
      x: (Math.max(box.left, left) + Math.min(box.right, right)) / 2,
      y: box.top + box.height / 2,
    }));
    path.unshift({ x: Math.max(bounds[0].left - 20, left), y: path[0].y });
    path.push({ x: Math.min(bounds.at(-1).right + 20, right), y: path.at(-1).y });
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
      const y = from.y + (to.y - from.y) * portion + showcase.getBoundingClientRect().top - top;
      const card = document.elementFromPoint(x, y)?.closest('.ai-photo-card') ?? null;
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

  function moveAiSpotlight(event) {
    if (document.documentElement.dataset.siteMode !== 'overtime' || event.pointerType === 'touch') return;
    if (aiCardIntroFrame) hideAiSpotlight();
    showAiSpotlight(event.clientX, event.clientY, event.target.closest('.ai-photo-card'));
  }
  function leaveAiSpotlight() {
    if (!aiCardIntroFrame) hideAiSpotlight();
  }
  showcase.addEventListener('pointermove', moveAiSpotlight);
  showcase.addEventListener('pointerleave', leaveAiSpotlight);
  showcase.addEventListener('pointercancel', leaveAiSpotlight);
  list.addEventListener('scroll', hideAiSpotlight, { passive: true });
  window.addEventListener('blur', hideAiSpotlight);
  return hideAiSpotlight;
}

function createAiCurtain(reduced) {
  const curtain = document.getElementById('ai-curtain');
  const shutters = [...curtain.querySelectorAll('.ai-projector-shutter')];
  const light = curtain.querySelector('.ai-projector-light');
  const leader = curtain.querySelector('.ai-film-leader');
  const strip = leader.querySelector('.ai-film-strip');
  const label = strip.querySelector('.ai-film-title');
  const open = { transform: 'var(--shutter-open)' };
  const closed = { transform: 'translateY(0%)' };
  let busy = false, sequence = 0;
  const motions = new Set();
  function animate(node, frames, duration, delay = 0, easing = 'ease-in-out') {
    const motion = node.animate(frames, { duration, delay, easing, fill: 'both' });
    motions.add(motion);
    if (reduced.matches) motion.finish();
    return motion.finished.catch(() => {});
  }
  function clear() {
    sequence++;
    busy = false;
    for (const motion of motions) motion.cancel();
    motions.clear();
    curtain.hidePopover?.();
    curtain.hidden = true;
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) for (const motion of motions) motion.finish();
  });
  curtain.addEventListener('wheel', event => event.preventDefault(), { passive: false });
  function place() {
    if (curtain.showPopover) {
      curtain.showPopover();
    } else {
      (document.querySelector('#ai-preview[open]') || document.body).append(curtain);
    }
  }
  async function run(title, swap) {
    if (busy) return;
    if (reduced.matches || document.hidden) { swap(); return; }
    busy = true;
    const token = ++sequence;
    label.textContent = title ?? '';
    leader.hidden = !title;
    curtain.hidden = false;
    place();
    try {
      await Promise.all([
        ...shutters.map(blade => animate(blade, [open, closed], 300, 0, 'cubic-bezier(.48,.04,.24,1)')),
        animate(light, [{ opacity: 0 }, { opacity: .58 }], 300),
      ]);
      if (token !== sequence) return;
      // Change the page only while both halves of the gate are opaque and meet.
      swap();
      if (!curtain.showPopover) place();
      if (title) {
        await Promise.all([
          animate(leader, [
            { opacity: 0 }, { opacity: 1, offset: .18 }, { opacity: 1, offset: .82 }, { opacity: 0 },
          ], 380, 0, 'linear'),
          animate(strip, [
            { transform: 'translateY(var(--film-pitch))' }, { transform: 'translateY(0)' },
          ], 215, 0, 'cubic-bezier(.18,.74,.22,1)'),
        ]);
      }
      if (token !== sequence) return;
      await Promise.all([
        ...shutters.map(blade => animate(blade, [closed, open], 420, 0, 'cubic-bezier(.28,.08,.18,1)')),
        animate(light, [{ opacity: .58 }, { opacity: .20, offset: .52 }, { opacity: 0 }], 420),
      ]);
    } finally {
      if (token === sequence) clear();
    }
  }
  return { run, clear, get busy() { return busy; } };
}

function mountAiFilm(theater, reduced, showcase, list, hideSpotlight) {
  const film = document.getElementById('ai-gallery');
  const sequence = film.closest('.ai-gallery-sequence');
  const pin = film.querySelector('.ai-gallery-pin');
  const plane = film.querySelector('.ai-wall-plane');
  const [left, middle, right] = plane.querySelectorAll('.ai-wall-column');
  const invite = film.querySelector('.ai-wall-invitation');
  let castLanded = false;
  let active = false, frame = 0;
  let pinnedProgress = null;
  function renderOpening(entry, projected) {
    const moving = entry > 0 && !projected && !reduced.matches;
    if (moving) {
      const bounds = pin.getBoundingClientRect();
      const listTop = list.getBoundingClientRect().top - bounds.top;
      showcase.style.setProperty('--ai-stage-width', bounds.width + 'px');
      showcase.style.setProperty('--ai-list-top', listTop + 'px');
      showcase.style.setProperty('--ai-open', recapEase(entry, 0, .96));
      showcase.style.setProperty('--ai-paper', 1 - recapEase(entry, .03, .52));
      showcase.style.setProperty('--ai-neighbors', 1 - recapEase(entry, 0, .52));
    }
    showcase.classList.toggle('is-projecting', moving);
    showcase.classList.toggle('is-projected', projected);
    showcase.style.opacity = reduced.matches ? 1 - recapEase(entry, .12, .88) : '';
    const leaveCards = entry > .12;
    if (leaveCards && !showcase.inert) {
      hideSpotlight();
      if (showcase.contains(document.activeElement)) film.focus({ preventScroll: true });
    }
    showcase.inert = leaveCards;
  }
  function render(preservePosition = false) {
    frame = 0;
    const height = pin.clientHeight;
    if (!height) return;
    const roomTop = theater.getBoundingClientRect().top;
    const galleryTop = film.getBoundingClientRect().top;
    const sequenceTop = sequence.getBoundingClientRect().top;
    const entryLength = galleryTop - sequenceTop;
    const wallLength = film.offsetHeight - height;
    let traveled = roomTop - galleryTop;
    // The long case studies above reflow on resize. Keep the current film frame
    // anchored to its chapter even when the chapter's document position moves.
    if (preservePosition && pinnedProgress !== null) {
      const target = pinnedProgress * (pinnedProgress < 0 ? entryLength : wallLength);
      theater.scrollBy({ top: target - traveled, behavior: 'instant' });
      traveled = roomTop - film.getBoundingClientRect().top;
    }
    const entryTravel = entryLength + traveled;
    const entry = entryTravel <= 1 ? 0 : Math.min(1, entryTravel / entryLength);
    const p = Math.max(0, Math.min(1, traveled / wallLength));
    pinnedProgress = entryTravel >= -1 && traveled <= wallLength + 1 ? (traveled < -1 ? entry - 1 : p) : null;
    renderOpening(entry, traveled >= -1);
    const gather = reduced.matches ? 1 : recapEase(p, .08, .46);
    const tip = reduced.matches ? 0 : recapEase(p, .48, .82);
    const veil = reduced.matches ? recapEase(p, .38, .62) : recapEase(p, .55, .85);
    pin.style.setProperty('--gather', gather);
    pin.style.setProperty('--veil', veil);
    const spread = 1 - gather;
    left.style.transform = `translate(${-spread * 66}%, ${spread * 38}%)`;
    right.style.transform = `translate(${spread * 66}%, ${-spread * 38}%)`;
    middle.style.transform = `scale(${1 + spread * .45})`;
    plane.style.transform = `perspective(1100px) rotateX(${tip * 16}deg) translateY(${-tip * 8}%) scale(${1 + tip * .18})`;
    const words = recapEase(p, .56, .74);
    invite.style.opacity = words;
    invite.style.transform = reduced.matches ? '' : `translateY(${(1 - words) * 10}%)`;
    invite.inert = words < .72;
    if ((!castLanded && p >= .75) || (castLanded && p < .60)) {
      castLanded = !castLanded;
      pin.classList.toggle('cast-arriving', castLanded);
    }
  }
  function update() { if (active && !frame) frame = requestAnimationFrame(() => render()); }
  function resize() { if (active) render(true); }
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) render();
    else pinnedProgress = null;
  }, { root: theater }).observe(sequence);
  theater.addEventListener('scroll', update, { passive: true });
  const layout = new ResizeObserver(update);
  layout.observe(pin);
  layout.observe(showcase.querySelector('.ai-showcase-heading'));
  window.addEventListener('resize', resize);
  reduced.addEventListener('change', resize);
  return render;
}

function createAiGallery({ showcase, preview, theater, reduced, navigate }) {
  const list = showcase.querySelector('.ai-showcase-cards');
  const items = [...list.querySelectorAll('.ai-photo-card')];
  const cards = items.filter(item => item.matches('button'));
  const curtain = createAiCurtain(reduced);
  const hero = preview.querySelector('.ai-preview-hero');
  const front = hero.querySelector('.ai-preview-front');
  const cover = preview.querySelector('.ai-preview-cover');
  const art = preview.querySelector('.ai-preview-art img');
  const thumbs = preview.querySelector('.ai-preview-thumbs');
  const copy = preview.querySelector('.ai-preview-copy');
  const dismiss = preview.querySelector('.ai-preview-dismiss');
  const practiceLink = preview.querySelector('.ai-preview-link');
  const next = preview.querySelector('.ai-preview-next');
  const title = index => cards[index].getAttribute('aria-label');
  const nextIndex = () => (current + 1) % cards.length;
  const hideSpotlight = mountCardSpotlight(showcase, list, items, theater, reduced, preview);
  const entryAnimations = [];
  let current = 0, originHash = null;

  let undoingPreview = false;
  for (const [index, card] of cards.entries()) {
    card.addEventListener('click', () => openProject(index));
    const button = document.createElement('button');
    button.type = 'button';
    const image = card.querySelector('.ai-showcase-art img').cloneNode();
    const caption = document.createElement('span');
    caption.textContent = title(index);
    button.append(image, caption);
    button.addEventListener('click', () => changeProject(index));
    thumbs.append(button);
  }
  function setProject(index) {
    current = index;
    const card = cards[index];
    const source = card.querySelector('.ai-showcase-art img');
    const evidence = card.querySelector('template')?.content.querySelector('img') || source;
    const practice = card.dataset.practice && document.getElementById(card.dataset.practice);
    cover.src = source.getAttribute('src');
    preview.style.setProperty('--ai-focal-x', card.dataset.focal);
    art.parentElement.hidden = evidence === source;
    for (const [i, button] of [...thumbs.children].entries()) button.hidden = i === index;
    art.width = evidence.width;
    art.height = evidence.height;
    art.src = evidence.getAttribute('src');
    art.alt = evidence.alt || title(index) + '作品图';
    document.getElementById('ai-preview-title').textContent = title(index);
    document.getElementById('ai-preview-description').textContent = card.dataset.summary || practice?.querySelector(':scope > p')?.textContent || '';
    practiceLink.hidden = !practice;
    if (practice) practiceLink.href = '#' + practice.id;
    else practiceLink.removeAttribute('href');
    next.querySelector('strong').textContent = title(nextIndex());
    preview.scrollTop = 0;
  }
  list.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const index = items.indexOf(event.target);
    if (index < 0) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    items[Math.max(0, Math.min(items.length - 1, index + direction))].focus();
  });
  function finishEntry() {
    for (const motion of entryAnimations.splice(0)) motion.cancel();
    preview.classList.remove('is-opening');
    cards[current].classList.remove('is-expanding');
    front.replaceChildren();
  }
  function cardOrigin(card) {
    const bounds = card.getBoundingClientRect();
    const style = getComputedStyle(card);
    const scale = parseFloat(style.scale) || 1;
    const width = parseFloat(style.width) * scale;
    const height = parseFloat(style.height) * scale;
    return {
      frame: {
        left: (bounds.left + (bounds.width - width) / 2) + 'px',
        top: (bounds.top + (bounds.height - height) / 2) + 'px',
        width: width + 'px', height: height + 'px',
        rotate: style.rotate,
        borderRadius: style.borderRadius,
      },
      shadow: style.boxShadow,
      filter: getComputedStyle(card.querySelector('.ai-showcase-art img')).filter,
    };
  }
  function flipCardOpen(card, origin) {
    const bounds = hero.getBoundingClientRect();
    const zoom = Math.min(bounds.width * .84 / card.offsetWidth, bounds.height * .76 / card.offsetHeight);
    const width = card.offsetWidth * zoom;
    const height = card.offsetHeight * zoom;
    const perspective = 'perspective(' + Math.max(900, bounds.width * 1.5) + 'px)';
    const timing = { duration: 820, fill: 'both' };
    front.replaceChildren(card.querySelector('.ai-photo-face').cloneNode(true));
    front.style.boxShadow = origin.shadow;
    card.classList.add('is-expanding');
    // Keep the paper and its photograph in proportion until the card turns edge-on.
    const frame = hero.animate([
      { ...origin.frame, easing: 'cubic-bezier(.25,.64,.34,1)' },
      {
        left: (bounds.left + (bounds.width - width) / 2) + 'px',
        top: (bounds.top + (bounds.height - height) / 2) + 'px',
        width: width + 'px', height: height + 'px', rotate: '0deg', borderRadius: origin.frame.borderRadius,
        offset: .5, easing: 'cubic-bezier(.32,.05,.25,1)',
      },
      { left: '0px', top: '0px', width: '100%', height: '100%', rotate: '0deg', borderRadius: '0%' },
    ], timing);
    const turn = hero.animate([
      { transform: perspective + ' rotateY(0deg)' },
      { transform: perspective + ' rotateY(180deg)' },
    ], { ...timing, easing: 'cubic-bezier(.43,.04,.57,.96)' });
    const liftLight = front.querySelector('img').animate([{ filter: origin.filter }, { filter: 'none' }],
      { duration: timing.duration / 3, easing: 'ease-out', fill: 'both' });
    entryAnimations.push(frame, turn, liftLight);
    frame.finished.then(() => {
      if (entryAnimations.includes(frame)) finishEntry();
    }, () => {});
  }
  function openProject(index, restore = false) {
    if (preview.open || (!restore && curtain.busy)) return;
    const card = cards[index];
    const origin = !restore && !reduced.matches && card.offsetWidth ? cardOrigin(card) : null;
    hideSpotlight();
    originHash = location.hash;
    setProject(index);
    if (!restore) history.pushState({ ...history.state, aiTicket: index }, '', location.href);
    preview.classList.toggle('is-opening', !!origin);
    preview.showModal();
    preview.scrollTop = 0;
    if (origin) flipCardOpen(card, origin);
  }
  function closePreview(restoreFocus = false) {
    if (!preview.open) return;
    finishEntry();
    preview.close();
    if (restoreFocus) cards[current].focus({ preventScroll: true });
  }
  function focusAfterTraversal() {
    // Fragment traversal restores focus to #ai after popstate listeners return.
    requestAnimationFrame(() => {
      const fragment = document.getElementById(location.hash.slice(1));
      const focus = document.activeElement;
      if (!preview.open && location.hash === originHash && (focus === fragment || focus === document.body)) {
        cards[current].focus({ preventScroll: true });
      }
    });
  }
  function returnToGallery(undoEntry = true) {
    curtain.run('AIGC DESIGN', () => {
      closePreview(true);
      if (undoEntry && Number.isInteger(history.state?.aiTicket)) {
        undoingPreview = true;
        history.back();
      } else {
        focusAfterTraversal();
      }
    });
  }
  dismiss.onclick = () => returnToGallery();
  preview.addEventListener('cancel', event => { event.preventDefault(); returnToGallery(); });
  reduced.addEventListener('change', () => { if (reduced.matches) finishEntry(); });
  function changeProject(index) {
    curtain.run(title(index), () => {
      finishEntry();
      setProject(index);
      history.replaceState({ ...history.state, aiTicket: index }, '', location.href);
      dismiss.focus({ preventScroll: true });
    });
  }
  next.onclick = () => changeProject(nextIndex());
  preview.querySelector('.ai-preview-down').onclick = () => {
    copy.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' });
    copy.focus({ preventScroll: true });
  };
  const labels = {
    '#ai': 'AIGC DESIGN', '#ai-gallery': '作品图集', '#ai-motion': 'AE 动效插件', '#ai-prototype': 'Codex 工作流',
    '#contact': '邀我面试', '#projects': '项目复盘',
  };
  function visit(hash) {
    curtain.run(labels[hash], () => navigate(hash));
  }
  function follow(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    visit(event.currentTarget.hash);
  }
  document.querySelectorAll('.ai-wall-link, .ai-wall-invitation a, .ai-preview-link, .ai-home-link').forEach(link => link.addEventListener('click', follow));
  function restoreHistory() {
    const index = history.state?.aiTicket;
    if (Number.isInteger(index) && cards[index] && !preview.open && document.body.hasAttribute('data-reading-ai')) {
      openProject(index, true);
    }
  }
  window.addEventListener('popstate', () => {
    // The close button consumes the modal history entry while the curtain covers the page.
    // A second dismissal here would interrupt the projector reopening.
    if (undoingPreview) {
      undoingPreview = false;
      if (location.hash === originHash && !Number.isInteger(history.state?.aiTicket)) {
        focusAfterTraversal();
        return;
      }
    }
    curtain.clear();
    if (preview.open && location.hash === originHash && !Number.isInteger(history.state?.aiTicket)) returnToGallery(false);
    else restoreHistory();
  });
  const renderFilm = mountAiFilm(theater, reduced, showcase, list, hideSpotlight);
  return { cards, closePreview, restoreHistory, visit, renderFilm };
}
