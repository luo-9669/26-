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

function mountAiFilm(theater, reduced, showcase, list, hideSpotlight) {
  const film = document.getElementById('ai-gallery');
  const sequence = film.closest('.ai-gallery-sequence');
  const pin = film.querySelector('.ai-gallery-pin');
  const plane = film.querySelector('.ai-wall-plane');
  const origin = plane.querySelector('.ai-wall-origin');
  let active = false, frame = 0;
  let pinnedProgress = null;
  function renderOpening(progress, projected) {
    // Let the cards stay still and clickable for the first quarter-screen.
    const hold = reduced.matches ? 0 : .125;
    const entry = Math.max(0, (progress - hold) / (1 - hold));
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
    const wallLength = Math.max(1, film.offsetHeight - height);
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
    // The original wall choreography spans 2.25 reader heights. Release the pin
    // after the tilt, then fade the artwork as the workflow scrolls into view.
    const wallProgress = traveled / (height * 2.25);
    const gather = reduced.matches ? 1 : recapEase(wallProgress, .08, .46);
    const tip = reduced.matches ? 0 : recapEase(wallProgress, .48, .82);
    plane.inert = traveled < -1;
    plane.classList.toggle('is-full-frame', gather === 0);
    plane.style.setProperty('--origin-x', origin.offsetLeft + 'px');
    plane.style.setProperty('--origin-y', origin.offsetTop + 'px');
    pin.style.setProperty('--gather', gather);
    plane.style.transform = reduced.matches ? '' : `perspective(1100px) rotateX(${tip * 16}deg) translateY(${-tip * 8}%) scale(${1 + tip * .18})`;
    plane.style.opacity = 1 - recapEase((traveled - wallLength) / height, 0, 1);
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

function createAiGallery({ showcase, preview, theater, reduced, enterWall }) {
  const film = showcase.closest('.ai-gallery-film');
  const list = showcase.querySelector('.ai-showcase-cards');
  const items = [...list.querySelectorAll('.ai-photo-card')];
  const showcaseCards = items.filter(item => item.matches('button'));
  const projects = showcaseCards.filter(card => !card.dataset.copyOf);
  const wall = film.querySelector('.ai-wall-tiles');
  const wallSources = new Map();
  const featuredTiles = document.createDocumentFragment();
  for (const card of showcaseCards) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'ai-wall-card';
    for (const attribute of ['aria-label', 'aria-haspopup', 'aria-controls']) {
      tile.setAttribute(attribute, card.getAttribute(attribute));
    }
    const image = card.querySelector('.ai-showcase-art img').cloneNode();
    tile.append(image);
    wallSources.set(tile, card);
    if (card.closest('.ai-gallery-origin')) {
      // Reserve the first print's place while its button shrinks from the full stage.
      const slot = document.createElement('div');
      slot.className = 'ai-wall-origin';
      slot.style.aspectRatio = image.width + ' / ' + image.height;
      tile.classList.add('ai-wall-focus');
      slot.append(tile);
      featuredTiles.append(slot);
    } else {
      featuredTiles.append(tile);
    }
  }
  wall.prepend(featuredTiles);
  const cards = [...showcaseCards, ...wall.querySelectorAll('.ai-wall-card')];
  const projectFor = trigger => {
    const card = wallSources.get(trigger) ?? trigger;
    return card.dataset.copyOf ? document.getElementById(card.dataset.copyOf) : card;
  };
  const art = preview.querySelector('.ai-preview-art');
  const thumbs = preview.querySelector('.ai-preview-thumbs');
  const dismiss = preview.querySelector('.ai-preview-dismiss');
  const next = preview.querySelector('.ai-preview-next');
  const title = index => cards[index].getAttribute('aria-label');
  const hideSpotlight = mountCardSpotlight(showcase, list, items, theater, reduced, preview);
  let current = 0, originHash = null, wallProgress = null;

  let undoingPreview = false;
  for (const [index, card] of cards.entries()) {
    card.addEventListener('click', () => openProject(index));
    if (!projects.includes(card)) continue;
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
    const trigger = cards[index];
    const fromWall = trigger.matches('.ai-wall-card');
    preview.classList.toggle('is-wall-preview', fromWall);
    const card = projectFor(trigger);
    const artwork = card.querySelector('template')?.content || card.querySelector('.ai-showcase-art img');
    thumbs.hidden = next.hidden = fromWall;
    for (const [i, button] of [...thumbs.children].entries()) button.hidden = projects[i] === card;
    art.replaceChildren(artwork.cloneNode(true));
    document.getElementById('ai-preview-title').textContent = title(index);
    if (!fromWall) {
      const following = projects[projects.indexOf(card) + 1];
      next.querySelector('small').textContent = following ? '下一件作品' : '下一页';
      next.querySelector('strong').textContent = following ? following.getAttribute('aria-label') : '进入作品墙';
      next.onclick = following ? () => changeProject(cards.indexOf(following)) : enterWall;
    }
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
  function openProject(index, restore = false) {
    if (preview.open || undoingPreview) return;
    const card = cards[index];
    hideSpotlight();
    originHash = location.hash;
    wallProgress = card.matches('.ai-wall-card')
      ? (history.state?.aiWallProgress ?? (theater.getBoundingClientRect().top - film.getBoundingClientRect().top) / theater.clientHeight)
      : null;
    setProject(index);
    if (!restore) history.pushState({ ...history.state, aiTicket: index, aiWallProgress: wallProgress }, '', location.href);
    preview.showModal();
    preview.scrollTop = 0;
  }
  function closePreview(restoreFocus = false) {
    if (!preview.open) return;
    preview.close();
    if (restoreFocus) cards[current].focus({ preventScroll: true });
  }
  function focusAfterTraversal() {
    // The browser may scroll back to the fragment after popstate listeners return.
    requestAnimationFrame(() => {
      if (preview.open || location.hash !== originHash) return;
      if (wallProgress !== null) {
        const offset = film.getBoundingClientRect().top - theater.getBoundingClientRect().top;
        theater.scrollBy({ top: offset + wallProgress * theater.clientHeight, behavior: 'instant' });
        renderFilm();
      }
      const fragment = document.getElementById(location.hash.slice(1));
      const focus = document.activeElement;
      if (focus === fragment || focus === film || focus === document.body) {
        cards[current].focus({ preventScroll: true });
      }
    });
  }
  function returnToGallery() {
    if (!preview.open) return;
    closePreview(true);
    if (Number.isInteger(history.state?.aiTicket)) {
      undoingPreview = true;
      history.back();
    }
  }
  dismiss.onclick = returnToGallery;
  preview.addEventListener('cancel', event => { event.preventDefault(); returnToGallery(); });
  function changeProject(index) {
    setProject(index);
    history.replaceState({ ...history.state, aiTicket: index }, '', location.href);
    dismiss.focus({ preventScroll: true });
  }
  function restoreHistory() {
    const index = history.state?.aiTicket;
    if (Number.isInteger(index) && cards[index] && !preview.open && document.body.hasAttribute('data-reading-ai')) {
      openProject(index, true);
    }
  }
  window.addEventListener('popstate', () => {
    const leavingPreview = preview.open || undoingPreview;
    undoingPreview = false;
    if (leavingPreview && location.hash === originHash && !Number.isInteger(history.state?.aiTicket)) {
      closePreview(true);
      focusAfterTraversal();
    } else {
      restoreHistory();
    }
  });
  const renderFilm = mountAiFilm(theater, reduced, showcase, list, hideSpotlight);
  return { cards, closePreview, restoreHistory, renderFilm };
}
