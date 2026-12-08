(() => {
  const closeButton = document.querySelector('.ai-preview-dismiss');
  const embedded = window.parent !== window && window.name === 'playroom-resume';
  if (embedded) closeButton.focus({ preventScroll: true });
  function closeResume() {
    if (embedded) window.parent.postMessage('playroom:close-resume', '*');
    else location.assign(document.querySelector('link[rel="up"]').href);
  }
  closeButton.addEventListener('click', closeResume);
  const preview = document.getElementById('award-preview');
  const links = document.querySelectorAll('.award');
  let activeLink, anchorY, dismissTimer;

  function positionPreview() {
    if (!activeLink) return;
    // “明日之星” can span two lines. Anchor to the line the reader pointed at.
    const lines = [...activeLink.getClientRects()];
    const line = lines.find(rect => anchorY >= rect.top && anchorY <= rect.bottom) || lines[0];
    const { width, height } = preview.getBoundingClientRect();
    const gap = 8, edge = 12;
    const x = Math.min(line.left, window.innerWidth - width - edge);
    const below = line.bottom + gap;
    const y = below + height <= window.innerHeight - edge ? below : line.top - gap - height;
    preview.style.left = Math.max(edge, x) + 'px';
    preview.style.top = Math.max(edge, y) + 'px';
  }

  function show(link, pointerY) {
    clearTimeout(dismissTimer);
    activeLink?.setAttribute('aria-expanded', 'false');
    activeLink = link;
    anchorY = pointerY;
    link.setAttribute('aria-expanded', 'true');
    if (!preview.hasAttribute('src')) preview.src = link.href;
    preview.hidden = false;
    positionPreview();
  }
  function hide() {
    clearTimeout(dismissTimer);
    activeLink?.setAttribute('aria-expanded', 'false');
    activeLink = null;
    preview.hidden = true;
  }
  function dismissSoon() {
    clearTimeout(dismissTimer);
    dismissTimer = setTimeout(hide, 140);
  }

  for (const link of links) {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') show(link, event.clientY);
    });
    link.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch' && activeLink === link) dismissSoon();
    });
    link.addEventListener('focus', () => { if (link.matches(':focus-visible')) show(link); });
    link.addEventListener('blur', () => { if (activeLink === link) hide(); });
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (event.pointerType === 'touch' && activeLink === link) hide();
      else show(link, event.detail ? event.clientY : undefined);
    });
  }
  preview.addEventListener('pointerenter', () => clearTimeout(dismissTimer));
  preview.addEventListener('pointerleave', dismissSoon);
  document.addEventListener('pointerdown', event => {
    if (activeLink && !event.target.closest('.award, #award-preview')) hide();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    if (activeLink) hide();
    else closeResume();
  });
  document.addEventListener('scroll', hide, { capture: true, passive: true });
  window.addEventListener('resize', positionPreview);
  window.addEventListener('blur', hide);
})();
