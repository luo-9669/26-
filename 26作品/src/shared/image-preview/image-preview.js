const pendingImageCleanup = new WeakMap();

function openPortfolioImages({pages, index = 0, trigger, dialog, dismiss, onPage}) {
  const buttonZoomStep = 0.15;
  const maxWheelZoomStep = 0.08;
  if (!pages.length || !pages[index] || dialog?.open) return;
  const temporary = !dialog;
  dialog ??= document.createElement('dialog');
  pendingImageCleanup.get(dialog)?.();
  dialog.classList.add('jogg-preview');
  dialog.innerHTML = `
    <button type="button" class="jogg-close" aria-label="关闭全屏预览" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    <div class="jogg-stage"><img alt="" draggable="false"></div>
    <div class="jogg-toolbar" role="group" aria-label="图片缩放">
      <button type="button" data-action="out">缩小</button><button type="button" data-action="fit">居中</button>
      <output></output><button type="button" data-action="in">放大</button>
    </div>
    <div class="image-pager" role="group" aria-label="图片翻页">
      <button type="button" data-action="prev" aria-label="上一页">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg>
      </button>
      <span aria-live="polite"></span>
      <button type="button" data-action="next" aria-label="下一页">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>
      </button>
    </div>
    <div class="image-tip" role="status" hidden></div>`;
  if (temporary) document.body.append(dialog);
  const stage = dialog.querySelector('.jogg-stage');
  const image = stage.firstElementChild;
  const reader = document.createElement('div');
  reader.className = 'image-long-read';
  reader.tabIndex = 0;
  reader.hidden = true;
  stage.after(reader);
  const tip = dialog.querySelector('.image-tip');
  const percentage = dialog.querySelector('output');
  const previous = dialog.querySelector('[data-action="prev"]');
  const fitScale = () => pages[index].segments
    ? Math.min(1, reader.clientWidth / pages[index].segments[0].width)
    : Math.min(1, (dialog.clientWidth - 24) / image.naturalWidth,
    Math.max(1, dialog.clientHeight - 136) / image.naturalHeight);
  let scale = 1, x = 0, y = 0, drag, timer;
  function render() {
    if (pages[index].segments) {
      reader.style.setProperty('--read-width', pages[index].segments[0].width * scale + 'px');
    } else {
      image.style.width = image.naturalWidth * scale + 'px';
      image.style.height = image.naturalHeight * scale + 'px';
      image.style.transform = 'translate(-50%, -50%) translate(' + x + 'px,' + y + 'px)';
    }
    percentage.textContent = Math.round(scale * 100) + '%';
    dialog.querySelector('[data-action="out"]').disabled = scale <= Math.min(0.25, fitScale());
    dialog.querySelector('[data-action="in"]').disabled = scale >= 3;
  }
  function center() {
    if (!pages[index].segments && !image.naturalWidth) return;
    x = y = 0;
    scale = fitScale();
    render();
  }
  function zoom(delta) {
    if (!pages[index].segments && !image.naturalWidth) return;
    scale = Math.min(3, Math.max(Math.min(0.25, fitScale()), scale + delta));
    render();
  }
  function notify(message) {
    clearTimeout(timer);
    tip.textContent = message;
    tip.hidden = false;
    timer = setTimeout(() => { tip.hidden = true; }, 1700);
  }
  function showPage(next) {
    clearTimeout(timer);
    tip.hidden = true;
    index = next;
    drag = null;
    const page = pages[index];
    image.onload = image.onerror = null;
    stage.hidden = Boolean(page.segments);
    reader.hidden = !page.segments;
    reader.replaceChildren();
    if (page.segments) {
      reader.setAttribute('aria-label', page.alt);
      reader.append(...page.segments.map(segment => segment.cloneNode()));
      center();
      reader.scrollTo(0, 0);
      reader.focus({preventScroll: true});
    } else {
      image.style.visibility = 'hidden';
      image.onload = () => { center(); image.style.visibility = ''; };
      image.onerror = () => notify('图片加载失败');
      image.alt = page.alt || '作品原图';
      image.src = page.src;
      if (image.complete && image.naturalWidth) image.onload();
    }
    previous.disabled = index === 0;
    dialog.querySelector('.image-pager span').textContent = (index + 1) + ' / ' + pages.length;
    dialog.setAttribute('aria-label', (page.alt || '作品原图') + ' 全屏预览');
    if (index === pages.length - 1) notify('已是最后一页');
    onPage?.(index);
  }
  function turn(by) {
    const next = index + by;
    if (next >= pages.length) notify('已是最后一页');
    else if (next >= 0) showPage(next);
  }
  const close = dismiss || (() => dialog.close());
  const events = new AbortController();
  const options = {signal: events.signal};
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); }, options);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') event.stopPropagation();
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    turn(event.key === 'ArrowLeft' ? -1 : 1);
  }, options);
  dialog.onclick = event => {
    if (event.target === stage || event.target.closest('.jogg-close')) { close(); return; }
    switch (event.target.closest('button')?.dataset.action) {
      case 'prev': turn(-1); break;
      case 'next': turn(1); break;
      case 'fit': center(); break;
      case 'in': zoom(buttonZoomStep); break;
      case 'out': zoom(-buttonZoomStep); break;
    }
  };
  stage.addEventListener('wheel', event => {
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1;
    const delta = -event.deltaY * unit / 100 * maxWheelZoomStep;
    zoom(Math.max(-maxWheelZoomStep, Math.min(maxWheelZoomStep, delta)));
  }, {passive: false});
  image.ondblclick = () => {
    const enlarge = Math.abs(scale - fitScale()) < 0.08;
    center();
    if (enlarge) { scale = Math.min(3, Math.max(scale * 1.8, 1)); render(); }
  };
  image.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {id: event.pointerId, x: event.clientX - x, y: event.clientY - y};
    image.setPointerCapture(drag.id);
  };
  image.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    x = event.clientX - drag.x;
    y = event.clientY - drag.y;
    render();
  };
  image.onlostpointercapture = () => { drag = null; };
  const overflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  window.addEventListener('resize', center, options);
  function cleanup() {
    pendingImageCleanup.delete(dialog);
    image.onload = image.onerror = null;
    events.abort();
    clearTimeout(timer);
    document.body.style.overflow = overflow;
    dialog.onclick = null;
    dialog.replaceChildren();
    if (temporary) dialog.remove();
    if (trigger?.isConnected && !trigger.closest('[inert],[hidden]')) trigger.focus({preventScroll:true});
  }
  pendingImageCleanup.set(dialog, cleanup);
  dialog.addEventListener('close', () => {
    if (!dialog.open) cleanup();
  }, options);
  dialog.showModal();
  showPage(index);
}
