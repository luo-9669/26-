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

function createAiGallery({ showcase, preview, theater, reduced }) {
  const list = showcase.querySelector('.ai-showcase-cards');
  const cards = [...list.querySelectorAll('button.ai-photo-card')];
  list.addEventListener('wheel', event => {
    if (!event.cancelable || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const remaining = list.scrollWidth - list.clientWidth - list.scrollLeft;
    if (event.deltaY > 0 ? remaining <= 1 : list.scrollLeft <= 1) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? list.clientWidth : 1;
    event.preventDefault();
    list.scrollLeft += event.deltaY * unit;
  }, { passive: false });
  const projectFor = card => card.dataset.copyOf ? document.getElementById(card.dataset.copyOf) : card;
  const pages = [];
  const firstPage = new Map();
  cards.forEach((trigger, index) => {
    const project = projectFor(trigger);
    if (!firstPage.has(project)) {
      firstPage.set(project, pages.length);
      const template = project.querySelector('template');
      const originals = template?.content.querySelectorAll('img');
      if (originals?.length && template.hasAttribute('data-continuous')) {
        pages.push({segments: [...originals], alt: project.getAttribute('aria-label')});
      } else {
        pages.push(...(originals?.length ? originals : [project.querySelector('img')]));
      }
    }
    trigger.addEventListener('click', () => openProject(index));
  });
  const hideSpotlight = mountCardSpotlight(showcase, list, cards, theater, reduced, preview);
  let current = 0, originHash = null, undoingPreview = false;
  list.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const index = cards.indexOf(event.target);
    if (index < 0) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    cards[Math.max(0, Math.min(cards.length - 1, index + direction))].focus();
  });
  function openProject(index, restore = false) {
    if (preview.open || undoingPreview) return;
    const card = cards[index];
    hideSpotlight();
    originHash = location.hash;
    current = index;
    if (!restore) history.pushState({ ...history.state, aiTicket: index }, '', location.href);
    const saved = history.state?.aiPage;
    const initial = restore && Number.isInteger(saved) && pages[saved] ? saved : firstPage.get(projectFor(card));
    openPortfolioImages({dialog: preview, pages, index: initial, dismiss: returnToGallery,
      onPage: aiPage => history.replaceState({...history.state, aiPage}, '', location.href)});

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
  return { closePreview, restoreHistory };
}
