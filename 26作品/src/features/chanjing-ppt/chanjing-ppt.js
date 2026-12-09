function mountChanjingPpt(root = document) {
  const parseCard = root.querySelector('[data-ppt-demo="parse"]');
  const entry = root.querySelector('.ppt-upload-ready');
  if (!entry || !parseCard || parseCard.hasAttribute('data-state')) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const guide = root.querySelector('.ppt-guide');
  const cards = [...guide.querySelectorAll('.ppt-guide-card')];
  let centerCard = guide.querySelector('[data-position="center"]');
  const guideMenu = centerCard.querySelector('.ppt-guide-menu');
  for (const card of cards) {
    if (card === centerCard) continue;
    const menu = guideMenu.cloneNode(true);
    for (const option of menu.querySelectorAll('[data-ppt-step]')) {
      option.setAttribute('aria-pressed', String(option.dataset.pptStep === card.dataset.cardStep));
    }
    menu.inert = true;
    card.prepend(menu);
  }

  const guideClips = guide.querySelectorAll('video');
  const visibleClips = new Set();

  function syncGuidePlayback() {
    for (const clip of guideClips) {
      if (reduced.matches || document.hidden || clip.hidden || !visibleClips.has(clip)) {
        clip.pause();
        if (reduced.matches && clip.readyState) clip.load(); // Restore the step's poster.
      } else if (clip.paused) {
        clip.play().catch(() => {}); // The poster also works with autoplay disabled.
      }
    }
  }

  const guideObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visibleClips.add(target);
      else visibleClips.delete(target);
    }
    syncGuidePlayback();
  });
  for (const clip of guideClips) guideObserver.observe(clip);
  document.addEventListener('visibilitychange', syncGuidePlayback);
  reduced.addEventListener('change', syncGuidePlayback);

  const cardMoves = new WeakMap();
  function moveToCenter(nextCard) {
    const previousCard = centerCard;
    const moving = [previousCard, nextCard];
    const from = moving.map(card => card.getBoundingClientRect());
    for (const card of moving) cardMoves.get(card)?.cancel();

    previousCard.dataset.position = nextCard.dataset.position;
    nextCard.dataset.position = 'center';
    centerCard = nextCard;
    for (const card of moving) {
      const active = card === centerCard;
      card.querySelector('.ppt-guide-menu').inert = !active;
      card.querySelector('.ppt-side-preview').hidden = active;
    }
    centerCard.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });

    if (reduced.matches) return;
    moving.forEach((card, index) => {
      const start = from[index];
      const end = card.getBoundingClientRect();
      const translate = `translate(${start.left - end.left}px, ${start.top - end.top}px)`;
      const scale = `scale(${start.width / end.width}, ${start.height / end.height})`;
      const move = card.animate([{ transform: translate + ' ' + scale }, { transform: 'none' }],
        { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' });
      cardMoves.set(card, move);
    });
  }

  guide.addEventListener('click', event => {
    const button = event.target.closest('[data-ppt-step]');
    if (!button) return;
    const nextCard = cards.find(card => card.dataset.cardStep === button.dataset.pptStep);
    if (nextCard !== centerCard) moveToCenter(nextCard);
    const clip = centerCard.querySelector('video');
    if (!reduced.matches && clip.readyState) clip.currentTime = 0;
    syncGuidePlayback();
  });

  const preview = entry.querySelector('.ppt-example-state');
  const uploadPanel = preview.querySelector('[data-ppt-stage="upload"]');

  const animationOption = entry.querySelector('.ppt-animation');
  const animationToggle = animationOption.querySelector('button');
  const tooltip = animationOption.querySelector('[role="tooltip"]');
  let hoveringOption = false;
  animationOption.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hoveringOption = true;
    tooltip.hidden = false;
  });
  animationOption.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    hoveringOption = false;
    if (!animationToggle.matches(':focus-visible')) tooltip.hidden = true;
  });
  animationToggle.addEventListener('focus', () => {
    if (animationToggle.matches(':focus-visible')) tooltip.hidden = false;
  });
  animationToggle.addEventListener('blur', () => {
    if (!hoveringOption) tooltip.hidden = true;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !tooltip.hidden) {
      tooltip.hidden = true;
      event.preventDefault();
    }
  });

  function attachFileInput(zone, startUpload) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.ppt,.pptx,.pdf';
    input.hidden = true;
    const prompt = document.createElement('span');
    prompt.className = 'ppt-drop-prompt';
    prompt.setAttribute('aria-hidden', 'true');
    prompt.append(zone.querySelector('.ppt-file-pair').cloneNode(false), '松开以上传课件');
    zone.append(input, prompt);

    function useFiles(files, point) {
      if (!files.length) return;
      const { name, size } = files[0];
      let error = '';
      if (files.length > 1) error = '一次只能上传一个课件';
      else if (!/\.(pptx?|pdf)$/i.test(name)) error = '请选择 PPT、PPTX 或 PDF 文件';
      else if (!size) error = '文件为空，请重新选择';
      else if (size > 100 * 1024 * 1024) error = '上传失败，文件超过 100 MB';
      startUpload(name, error, point);
    }

    input.addEventListener('change', () => {
      useFiles(input.files);
      input.value = '';
    });
    let depth = 0;
    function clearDrag() {
      depth = 0;
      zone.removeAttribute('data-dragging');
    }
    const hasFiles = event => Array.from(event.dataTransfer?.types || []).includes('Files');
    zone.addEventListener('dragenter', event => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      depth++;
      zone.setAttribute('data-dragging', '');
    });
    zone.addEventListener('dragover', event => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
      zone.setAttribute('data-dragging', '');
    });
    zone.addEventListener('dragleave', event => {
      if (!zone.hasAttribute('data-dragging')) return;
      depth = Math.max(0, depth - 1);
      if (!depth || (event.relatedTarget && !zone.contains(event.relatedTarget))) clearDrag();
    });
    zone.addEventListener('drop', event => {
      clearDrag();
      if (!hasFiles(event)) return;
      event.preventDefault();
      useFiles(event.dataTransfer.files, { x: event.clientX, y: event.clientY });
    });
    document.addEventListener('dragend', clearDrag);
    window.addEventListener('blur', clearDrag);
    return () => input.click();
  }

  function mountFlow(parseEl, uploadEl) {
    const zone = uploadEl ? entry : parseEl;
    const hint = parseEl.querySelector('p');
    const parsingHints = [
      { from: 0, text: hint.textContent },
      { from: 40, text: '正在提取每页要点' },
      { from: 75, text: '正在生成逐页口播稿' },
      { from: 100, text: '每页课件的讲解文案已就绪' },
    ];
    const slides = Array.from({ length: 15 }, () => document.createElement('span'));
    parseEl.querySelector('.ppt-slide-strip').append(...slides);

    function makeStage(card, kind) {
      const label = card.querySelector('.ppt-progress-label');
      card.dataset.pptStage = kind;
      card.dataset.state = 'waiting';
      return {
        card, label, runningLabel: label.textContent,
        value: card.querySelector('.ppt-percent'),
        elapsed: 0,
      };
    }
    const upload = uploadEl && makeStage(uploadEl, 'upload');
    const parse = makeStage(parseEl, 'parse');
    let active, frame, previousTime;
    let replayTimer;
    let visible = false;
    let error = '';
    if (!upload) parse.label.setAttribute('aria-live', 'off');

    function progress(demo, percent) {
      const value = percent + '%';
      if (demo.value.textContent === value) return;
      demo.value.textContent = value;
      if (demo === parse) {
        const message = parsingHints.findLast(step => step.from <= percent).text;
        if (hint.textContent !== message) hint.textContent = message;
      }
    }

    function begin(demo) {
      if (upload) {
        upload.card.hidden = demo !== upload;
        parse.card.hidden = demo !== parse;
      }
      demo.elapsed = 0;
      demo.card.dataset.state = 'playing';
      demo.card.removeAttribute('data-transferred');
      demo.label.textContent = demo === upload && error ? '正在检查文件…' : demo.runningLabel;
      demo.value.hidden = Boolean(demo === upload && error);
      progress(demo, 0);
      for (const animation of demo.card.getAnimations({ subtree: true })) {
        if ('animationName' in animation) animation.currentTime = 0;
      }
    }

    function finish(demo) {
      if (demo === upload && error) {
        demo.card.dataset.state = 'error';
        demo.label.textContent = error;
        return;
      }
      progress(demo, 100);
      demo.value.hidden = false;
      demo.card.dataset.state = 'done';
      demo.label.textContent = demo === upload ? '上传完成' : 'AI解析完成';
    }

    function tick(now) {
      active.elapsed += now - previousTime;
      previousTime = now;
      const transfer = active === upload;
      const landing = transfer ? 480 : 100;
      const duration = transfer ? 2320 : 2760;
      const end = reduced.matches ? 500 : transfer && error ? 670 : landing + duration;
      const hold = transfer && !error ? 440 : 0;
      if (active.elapsed >= end + hold) {
        finish(active);
        syncPlayback();
        return;
      }
      if (active.elapsed >= end && !active.card.hasAttribute('data-transferred')) {
        active.card.setAttribute('data-transferred', '');
        active.label.textContent = '上传完成';
        progress(active, 100);
      } else if (active.elapsed < end && !reduced.matches && !(transfer && error)) {
        const t = Math.max(0, (active.elapsed - landing) / duration);
        progress(active, Math.floor(100 * (1 - Math.pow(1 - t, 1.35))));
      }
      frame = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      clearTimeout(replayTimer);
      cancelAnimationFrame(frame);
      active?.card.removeAttribute('data-advancing');
      active = null;
      if (!visible || document.hidden || (upload && preview.hidden)) return;
      active = upload && upload.card.dataset.state !== 'done' ? upload : parse;
      const state = active.card.dataset.state;
      if (state === 'error') return;
      if (state === 'done') {
        if (!upload && !reduced.matches) {
          replayTimer = setTimeout(() => {
            parse.card.dataset.state = 'waiting';
            syncPlayback();
          }, 1000);
        }
        return;
      }
      if (state === 'waiting') begin(active);
      active.card.setAttribute('data-advancing', '');
      previousTime = performance.now();
      frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([item]) => {
      if (item.isIntersecting && item.intersectionRatio < .5) return;
      visible = item.isIntersecting;
      syncPlayback();
    }, { threshold: [0, .5] });
    observer.observe(zone);
    document.addEventListener('visibilitychange', syncPlayback);
    reduced.addEventListener('change', syncPlayback);
    progress(parse, 0);
    if (!upload) return;

    const filename = uploadEl.querySelector('.ppt-filename span');
    const sampleName = filename.textContent;
    function placeFile(point) {
      const anchor = uploadEl.querySelector('.ppt-file-anchor').getBoundingClientRect();
      const bounds = zone.getBoundingClientRect();
      // Clamp the whole filename inside the drop target, including long names on phones.
      const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
      const dx = point ? point.x - (anchor.left + anchor.width / 2) : -bounds.width * .12;
      const dy = point ? point.y - (anchor.top + anchor.height / 2) : -bounds.height * .17;
      const x = clamp(dx, bounds.left + 13 - anchor.left, bounds.right - 13 - anchor.right);
      const y = clamp(dy, bounds.top + 13 - anchor.top, bounds.bottom - 13 - anchor.bottom);
      uploadEl.style.setProperty('--ppt-drop-x', x + 'px');
      uploadEl.style.setProperty('--ppt-drop-y', y + 'px');
    }

    const readyContent = entry.querySelector('.ppt-ready-content');
    function startUpload(name = sampleName, message = '', point) {
      const shouldFocus = readyContent.contains(document.activeElement) ||
        document.activeElement?.matches('.ppt-guide-start');
      preview.hidden = false;
      readyContent.inert = true;
      if (shouldFocus) preview.querySelector('[data-ppt-reset]').focus({ preventScroll: true });
      filename.textContent = name;
      filename.title = name;
      error = message;
      parse.card.dataset.state = 'waiting';
      begin(upload);
      placeFile(point);
      syncPlayback();
    }

    const pickFile = attachFileInput(zone, startUpload);
    entry.querySelector('.ppt-pick').addEventListener('click', pickFile);
    entry.addEventListener('click', event => {
      if (preview.hidden && !event.target.closest('button,.ppt-tools,input')) pickFile();
    });
    entry.querySelector('[data-ppt-choose]').addEventListener('click', pickFile);
    entry.querySelector('[data-ppt-reset]').addEventListener('click', () => {
      preview.hidden = true;
      readyContent.inert = false;
      syncPlayback();
      entry.querySelector('.ppt-pick').focus({ preventScroll: true });
    });
    guide.addEventListener('click', event => {
      if (!event.target.closest('.ppt-guide-start')) return;
      entry.scrollIntoView({ block: 'center', behavior: 'instant' });
      startUpload();
    });
  }

  const inlineParse = parseCard.cloneNode(true);
  inlineParse.removeAttribute('data-ppt-demo');
  inlineParse.className = 'ppt-inline-stage';
  inlineParse.hidden = true;
  preview.append(inlineParse);
  mountFlow(inlineParse, uploadPanel);
  mountFlow(parseCard);
}

mountChanjingPpt();

document.addEventListener('click', event => {
  const button = event.target.closest('.chanjing-ppt button');
  if (!button) return;
  if (button.matches('.ppt-tools button[aria-pressed]')) {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  }
});
