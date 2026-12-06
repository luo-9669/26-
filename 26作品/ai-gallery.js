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
  const columns = plane.querySelectorAll('.ai-wall-column');
  const [left, middle, right] = columns;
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
    for (const column of columns) column.inert = gather === 0;
    pin.style.setProperty('--gather', gather);
    const spread = 1 - gather;
    left.style.transform = `translate(${-spread * 66}%, ${spread * 38}%)`;
    right.style.transform = `translate(${spread * 66}%, ${-spread * 38}%)`;
    middle.style.transform = `scale(${1 + spread * .45})`;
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

function createAiGallery({ showcase, preview, theater, reduced, navigate }) {
  const film = showcase.closest('.ai-gallery-film');
  const list = showcase.querySelector('.ai-showcase-cards');
  const items = [...list.querySelectorAll('.ai-photo-card')];
  const showcaseCards = items.filter(item => item.matches('button'));
  const projects = showcaseCards.filter(card => !card.dataset.copyOf);
  const cards = [...showcaseCards, ...film.querySelectorAll('.ai-wall-card')];
  const projectFor = card => card.dataset.copyOf ? document.getElementById(card.dataset.copyOf) : card;
  const hero = preview.querySelector('.ai-preview-hero');
  const front = hero.querySelector('.ai-preview-front');
  const cover = preview.querySelector('.ai-preview-cover');
  const art = preview.querySelector('.ai-preview-art img');
  const thumbs = preview.querySelector('.ai-preview-thumbs');
  const copy = preview.querySelector('.ai-preview-copy');
  const down = preview.querySelector('.ai-preview-down');
  const dismiss = preview.querySelector('.ai-preview-dismiss');
  const practiceLink = preview.querySelector('.ai-preview-link');
  const next = preview.querySelector('.ai-preview-next');
  const title = index => cards[index].getAttribute('aria-label');
  const nextIndex = () => {
    const position = projects.indexOf(projectFor(cards[current]));
    return cards.indexOf(projects[(position + 1) % projects.length]);
  };
  const hideSpotlight = mountCardSpotlight(showcase, list, items, theater, reduced, preview);
  const entryAnimations = [];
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
    const source = (fromWall ? trigger : card).querySelector('img');
    const evidence = card.querySelector('template')?.content.querySelector('img') || source;
    const practice = card.dataset.practice && document.getElementById(card.dataset.practice);
    cover.src = source.getAttribute('src');
    cover.classList.toggle('ai-banner-cover', fromWall || source.classList.contains('ai-banner-cover'));
    preview.style.setProperty('--ai-focal-x', card.dataset.focal || '50%');
    down.hidden = copy.hidden = fromWall && evidence === source;
    thumbs.hidden = next.hidden = fromWall;
    art.parentElement.hidden = evidence === source;
    for (const [i, button] of [...thumbs.children].entries()) button.hidden = projects[i] === card;
    art.width = evidence.width;
    art.height = evidence.height;
    art.src = evidence.getAttribute('src');
    art.alt = evidence.alt || title(index) + '作品图';
    document.getElementById('ai-preview-title').textContent = title(index);
    document.getElementById('ai-preview-description').textContent = card.dataset.summary || practice?.querySelector(':scope > p')?.textContent || '';
    practiceLink.hidden = !practice;
    if (practice) practiceLink.href = '#' + practice.id;
    else practiceLink.removeAttribute('href');
    if (!fromWall) next.querySelector('strong').textContent = title(nextIndex());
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
    if (preview.open || undoingPreview) return;
    const card = cards[index];
    const animatePrint = !restore && !reduced.matches && card.matches('.ai-photo-card') && card.offsetWidth;
    const origin = animatePrint ? cardOrigin(card) : null;
    hideSpotlight();
    originHash = location.hash;
    wallProgress = card.matches('.ai-wall-card')
      ? (history.state?.aiWallProgress ?? (theater.getBoundingClientRect().top - film.getBoundingClientRect().top) / theater.clientHeight)
      : null;
    setProject(index);
    if (!restore) history.pushState({ ...history.state, aiTicket: index, aiWallProgress: wallProgress }, '', location.href);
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
    // The browser may scroll back to the fragment after popstate listeners return.
    requestAnimationFrame(() => {
      if (preview.open || location.hash !== originHash) return;
      if (wallProgress !== null) {
        const offset = film.getBoundingClientRect().top - theater.getBoundingClientRect().top;
        theater.scrollBy({ top: offset + wallProgress * theater.clientHeight, behavior: 'instant' });
        renderFilm();
        cards[current].focus({ preventScroll: true });
        return;
      }
      const fragment = document.getElementById(location.hash.slice(1));
      const focus = document.activeElement;
      if (focus === fragment || focus === document.body) {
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
  reduced.addEventListener('change', () => { if (reduced.matches) finishEntry(); });
  function changeProject(index) {
    finishEntry();
    setProject(index);
    history.replaceState({ ...history.state, aiTicket: index }, '', location.href);
    dismiss.focus({ preventScroll: true });
  }
  next.onclick = () => changeProject(nextIndex());
  down.onclick = () => {
    copy.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' });
    copy.focus({ preventScroll: true });
  };
  function follow(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(event.currentTarget.hash);
  }
  document.querySelectorAll('.ai-wall-link, .ai-preview-link').forEach(link => link.addEventListener('click', follow));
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
