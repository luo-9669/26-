(() => {
  const root = document.querySelector('.workflow');
  const buttons = [...root.querySelectorAll('[data-thread]')];
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const get = id => document.getElementById(`wf-${id}`);
  const paper = root.querySelector('.wf-paper');
  const accessDialog = get('access-dialog');
  const desktop = root.querySelector('.wf-desktop');
  const keychains = root.querySelector('.wf-keychains');
  const browserPane = root.querySelector('.wf-browser');
  const narrow = matchMedia('(max-width: 680px)');
  const sidebarToggle = get('sidebar-toggle');
  const localPage = get('local-page');
  const localContent = get('local-content');
  const localToggle = get('local-toggle');
  const localClose = get('local-close');
  const localExpand = get('local-expand');
  let current;
  let readingStart;
  let campaignFrame;
  let campaignMarkup;
  let pageInView = false;

  new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= .32) keychains.classList.add('is-arriving');
    else if (!entry.isIntersecting) keychains.classList.remove('is-arriving');
  }, { root: root.closest('#theater'), threshold: [0, .32] }).observe(root.querySelector('.wf-window-slot'));

  get('local-address').textContent = (location.host || '本地文件') + '/jogg-black-friday.html';
  function sendVisibility() {
    const visible = !localPage.hidden && !document.hidden && !localPage.inert
      && (pageInView || document.fullscreenElement === localPage) && !accessDialog.open;
    campaignFrame?.contentWindow?.postMessage({ type: 'jogg-page-visible', visible }, '*');
  }
  const previewObserver = new IntersectionObserver(([entry]) => {
    pageInView = entry.isIntersecting && entry.intersectionRatio >= .65;
    sendVisibility();
  }, { threshold: [0, .65] });
  previewObserver.observe(localContent);
  function mountCampaign(replay = false) {
    const frame = document.createElement('iframe');
    frame.title = 'Jogg 黑五活动互动网页';
    if (replay) frame.dataset.replay = 'true';
    const source = localContent.dataset.pageSrc;
    if (source.startsWith('data:')) {
      campaignMarkup ??= new TextDecoder().decode(decodeEmbeddedPage(source));
      frame.srcdoc = campaignMarkup;
    } else {
      frame.src = source;
    }
    campaignFrame = frame;
    localContent.replaceChildren(frame);
  }
  function setLocalPage(open) {
    if (open) setSidebar(false);
    localPage.hidden = !open;
    root.classList.toggle('wf-preview-open', open);
    localToggle.setAttribute('aria-expanded', String(open));
    localToggle.setAttribute('aria-label', open ? '收起本地页面' : '打开本地页面');
    localToggle.title = localToggle.getAttribute('aria-label');
    if (open) mountCampaign();
    else {
      if (document.fullscreenElement === localPage) document.exitFullscreen().catch(() => {});
      localContent.replaceChildren();
      campaignFrame = undefined;
    }
  }
  function toggleLocalPage() {
    if (localPage.hidden) {
      setLocalPage(true);
      localClose.focus({ preventScroll: true });
    } else {
      setSidebar(true);
      localToggle.focus({ preventScroll: true });
    }
    revealDesktop();
  }
  function revealDesktop() {
    const windowBounds = desktop.getBoundingClientRect();
    const readerBounds = root.closest('#theater').getBoundingClientRect();
    if (windowBounds.top >= readerBounds.top && windowBounds.bottom <= readerBounds.bottom) return;
    desktop.scrollIntoView({ block: windowBounds.height > readerBounds.height ? 'start' : 'center', behavior: 'instant' });
  }
  localToggle.addEventListener('click', toggleLocalPage);
  localClose.addEventListener('click', toggleLocalPage);
  window.addEventListener('message', event => {
    if (!campaignFrame || event.source !== campaignFrame.contentWindow) return;
    if (event.data?.type === 'jogg-page-ready') {
      if (campaignFrame.dataset.replay) {
        campaignFrame.contentWindow.postMessage({ type: 'jogg-user-replay' }, '*');
        delete campaignFrame.dataset.replay;
      }
      sendVisibility();
    }
    if (event.data?.type === 'jogg-close-page' && !document.fullscreenElement) toggleLocalPage();
  });
  get('local-reload').addEventListener('click', () => mountCampaign(true));
  localExpand.hidden = !document.fullscreenEnabled;
  localExpand.addEventListener('click', () => {
    const action = document.fullscreenElement === localPage ? document.exitFullscreen() : localPage.requestFullscreen();
    action.catch(() => {});
  });
  document.addEventListener('fullscreenchange', () => {
    localExpand.title = document.fullscreenElement === localPage ? '退出全屏' : '全屏查看网页';
    localExpand.setAttribute('aria-label', localExpand.title);
    sendVisibility();
  });
  document.addEventListener('visibilitychange', sendVisibility);
  accessDialog.addEventListener('toggle', sendVisibility);

  function positionReadingStart() {
    if (!readingStart || !paper.clientHeight) return;
    const bounds = paper.getBoundingClientRect();
    const scale = bounds.height / paper.offsetHeight;
    const padding = parseFloat(getComputedStyle(paper).paddingTop);
    let top = readingStart.getBoundingClientRect().top;
    const prompt = readingStart.previousElementSibling;
    if (prompt?.classList.contains('wf-bubble')) {
      const promptTop = prompt.getBoundingClientRect().top;
      if (top - promptTop <= paper.clientHeight * .28) top = promptTop;
    }
    paper.scrollTop += (top - bounds.top) / scale - padding;
    readingStart = null;
  }
  // A direct link can select a chat before the portfolio reader becomes visible.
  new ResizeObserver(positionReadingStart).observe(paper);

  const draft = get('draft');
  const submit = get('submit');
  const picker = get('picker');
  const chats = buttons.map(() => ({ draft: '', messages: [] }));
  const thinking = get('thinking');
  const cursor = desktop.querySelector('.wf-demo-cursor');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let playingBlock;
  let paperVisible = false;
  let nextStep;
  let replyTimer;

  function follow(part) {
    if (!paperVisible || !paper.clientHeight) return;
    const bounds = paper.getBoundingClientRect();
    const scale = bounds.height / paper.offsetHeight;
    const bottom = (part.getBoundingClientRect().bottom - bounds.bottom) / scale;
    const overflow = bottom + parseFloat(getComputedStyle(paper).paddingBottom);
    if (overflow > 1) paper.scrollBy({ top: overflow, behavior: 'smooth' });
  }
  function syncPlayback() {
    clearTimeout(replyTimer);
    if (!nextStep || !paperVisible || document.hidden || browserPane.inert || accessDialog.open) return;
    if (thinking.isConnected && !thinking.hidden) follow(thinking);
    replyTimer = setTimeout(nextStep.run, nextStep.delay);
  }
  function schedule(run, delay) {
    nextStep = { run, delay };
    syncPlayback();
  }
  new IntersectionObserver(entries => {
    const entry = entries.at(-1);
    paperVisible = entry.isIntersecting && entry.boundingClientRect.height > 0;
    syncPlayback();
  }, { root: root.closest('#theater') }).observe(paper);
  document.addEventListener('visibilitychange', syncPlayback);
  accessDialog.addEventListener('toggle', syncPlayback);

  function updateComposer() {
    const hasDraft = Boolean(draft.value.trim());
    const canStop = Boolean(playingBlock) && !hasDraft;
    submit.disabled = !canStop && !hasDraft;
    submit.toggleAttribute('data-playing', canStop);
    submit.setAttribute('aria-label', canStop ? '停止回放' : '发送消息');
  }
  function finishPlayback() {
    clearTimeout(replyTimer);
    nextStep = null;
    cursor.hidden = true;
    buttons[1].classList.remove('wf-demo-target');
    if (!playingBlock) return;
    thinking.remove();
    playingBlock.querySelectorAll('.wf-pending').forEach(part => part.classList.remove('wf-pending'));
    playingBlock.classList.remove('wf-playing');
    playingBlock = null;
    updateComposer();
  }
  function approachSecondChat() {
    const target = buttons[1];
    if (narrow.matches || !target.offsetWidth) {
      show(1);
      return;
    }
    const frame = desktop.getBoundingClientRect();
    const row = target.getBoundingClientRect();
    const scale = frame.width / desktop.offsetWidth;
    cursor.style.left = ((row.left + row.width * .65 - frame.left) / scale - desktop.clientLeft) + 'px';
    cursor.style.top = ((row.top + row.height * .55 - frame.top) / scale - desktop.clientTop) + 'px';
    target.classList.add('wf-demo-target');
    cursor.hidden = false;
    schedule(() => show(1), 840);
  }
  function advanceBlock() {
    const next = playingBlock.nextElementSibling;
    if (current < 2 && next) playBlock(next);
    else if (current === 0) approachSecondChat();
    else finishPlayback();
  }
  function revealReplyPart() {
    thinking.remove();
    const part = playingBlock.querySelector('.wf-pending');
    part.classList.remove('wf-pending');
    part.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    follow(part);
    if (playingBlock.querySelector('.wf-pending')) schedule(revealReplyPart, 500);
    else schedule(advanceBlock, 1000);
  }
  function playBlock(block) {
    playingBlock?.classList.remove('wf-playing');
    playingBlock = block;
    block.classList.add('wf-playing');
    if (!block.classList.contains('wf-answer')) {
      follow(block);
      schedule(advanceBlock, 900);
      return;
    }
    const parts = block.querySelectorAll(':scope > :not(ul, ol), :scope > :is(ul, ol) > li, table > tbody > tr');
    parts.forEach(part => part.classList.add('wf-pending'));
    block.append(thinking);
    thinking.hidden = false;
    schedule(parts.length ? revealReplyPart : advanceBlock, 900);
  }
  function preparePlayback(panel) {
    if (reducedMotion.matches || !panel.matches('.wf-history, .wf-transcript')) return;
    const answer = panel.querySelector('.wf-answer[data-reading-start], [data-reading-start] ~ .wf-answer')
      || panel.querySelector('.wf-answer');
    if (!answer?.childElementCount) return;
    playBlock(answer);
    updateComposer();
  }
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) finishPlayback(); });
  function setSidebar(open) {
    if (open && !localPage.hidden) setLocalPage(false);
    desktop.dataset.sidebar = open ? 'open' : 'closed';
    sidebarToggle.setAttribute('aria-expanded', String(open));
    sidebarToggle.setAttribute('aria-label', open ? '收起侧边栏' : '展开侧边栏');
    browserPane.inert = narrow.matches && open;
    localPage.inert = browserPane.inert;
    sendVisibility();
    syncPlayback();
  }
  setSidebar(!narrow.matches);
  narrow.addEventListener('change', () => setSidebar(!narrow.matches && localPage.hidden));
  sidebarToggle.addEventListener('click', () => setSidebar(desktop.dataset.sidebar === 'closed'));
  get('write').addEventListener('click', () => {
    if (narrow.matches) setSidebar(false);
    draft.focus({ preventScroll: true });
  });
  desktop.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (narrow.matches && desktop.dataset.sidebar === 'open') {
      event.stopPropagation();
      setSidebar(false);
      sidebarToggle.focus({ preventScroll: true });
    } else if (!localPage.hidden && (localPage.contains(event.target) || event.target === localToggle)) {
      event.stopPropagation();
      if (!document.fullscreenElement) toggleLocalPage();
    }
  });
  function setPicker(open) {
    picker.hidden = !open;
    get('add').setAttribute('aria-expanded', String(open));
  }
  function renderMessages() {
    get('local-messages').replaceChildren(...chats[current].messages.map(text => {
      const bubble = document.createElement('p');
      bubble.className = 'wf-bubble';
      bubble.textContent = text;
      return bubble;
    }));
  }
  function show(index) {
    finishPlayback();
    const changed = current !== index;
    current = index;
    draft.value = chats[index].draft;
    setPicker(false);
    renderMessages();
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      panels[i].hidden = index !== i;
    });
    const button = buttons[index];
    const panel = panels[index];
    if (changed) {
      const hasPreview = button.dataset.thread === 'jogg-black-friday';
      root.classList.toggle('wf-has-preview', hasPreview);
      localToggle.hidden = !hasPreview;
      setLocalPage(hasPreview);
    }
    get('thread-title').textContent = button.dataset.title || button.textContent;
    get('model-name').textContent = panel.dataset.model || '6.2 Astra';
    get('effort').textContent = panel.dataset.model ? 'Max' : '高';
    updateComposer();
    if (narrow.matches) setSidebar(false);
    panel.querySelectorAll('details[open]').forEach(detail => detail.open = false);
    paper.scrollTop = 0;
    readingStart = panel.querySelector('[data-reading-start]');
    positionReadingStart();
    preparePlayback(panel);
  }
  function select(index) {
    const pageWasHidden = localPage.hidden;
    const url = new URL(location.href);
    if (url.searchParams.get('chat') !== buttons[index].dataset.thread) {
      url.searchParams.set('chat', buttons[index].dataset.thread);
      url.hash = 'ai-prototype';
      history.pushState(null, '', url);
    }
    show(index);
    if (pageWasHidden !== localPage.hidden) revealDesktop();
  }
  function restore() {
    const id = new URLSearchParams(location.search).get('chat');
    show(Math.max(0, buttons.findIndex(button => button.dataset.thread === id)));
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    select(index);
    if (desktop.dataset.sidebar === 'closed') paper.focus({ preventScroll: true });
  }));
  buttons.forEach((thread, index) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.textContent = thread.textContent;
    item.addEventListener('click', () => {
      select(index);
      draft.focus({ preventScroll: true });
    });
    picker.append(item);
  });
  get('add').addEventListener('click', () => setPicker(picker.hidden));

  function decodeEmbeddedPage(source) {
    const encoded = source.slice(source.indexOf(',') + 1);
    return Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
  }

  document.addEventListener('click', event => {
    if (!get('composer').contains(event.target)) setPicker(false);
    if (narrow.matches && desktop.dataset.sidebar === 'open'
        && !event.target.closest('#wf-navigation, #wf-sidebar-toggle, #wf-local-close, #wf-local-toggle')) setSidebar(false);
  });
  get('composer').addEventListener('keydown', event => {
    if (event.key === 'Escape' && !picker.hidden) {
      event.stopPropagation();
      setPicker(false);
      get('add').focus();
    }
  });
  draft.addEventListener('input', () => {
    chats[current].draft = draft.value;
    finishPlayback();
    updateComposer();
  });
  paper.addEventListener('wheel', event => { if (event.deltaY < 0) finishPlayback(); }, { passive: true });
  paper.addEventListener('touchmove', finishPlayback, { passive: true });
  paper.addEventListener('keydown', event => {
    if (['Home', 'PageUp', 'ArrowUp'].includes(event.key)) finishPlayback();
  });
  draft.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Enter' && !event.isComposing && !event.shiftKey) {
      event.preventDefault();
      if (!submit.disabled) get('composer').requestSubmit();
    }
  });
  get('composer').addEventListener('submit', event => {
    event.preventDefault();
    finishPlayback();
    const text = draft.value.trim();
    if (!text) return;
    chats[current].messages.push(text);
    chats[current].draft = draft.value = '';
    renderMessages();
    updateComposer();
    paper.scrollTop = paper.scrollHeight;
    draft.focus({ preventScroll: true });
  });
  window.addEventListener('popstate', restore);
  restore();

  function createProject(name) {
    return { name: name.trim(), template: '空白项目', access: '仅自己' };
  }
  let project;
  get('source').textContent = createProject.toString();
  get('name').addEventListener('input', () => get('name').setCustomValidity(''));
  get('create').addEventListener('submit', event => {
    event.preventDefault();
    if (!get('name').value.trim()) {
      get('name').setCustomValidity('请输入项目名称');
      get('name').reportValidity();
      return;
    }
    project = createProject(get('name').value);
    get('project').textContent = project.name;
    get('create').hidden = true;
    get('settings').hidden = false;
    get('status').textContent = '已创建。现在可以补充项目配置。';
    get('template').focus({ preventScroll: true });
  });
  get('settings').addEventListener('submit', event => {
    event.preventDefault();
    project.template = get('template').value;
    project.access = get('access').value;
    get('status').textContent = `本次演示已保存：${project.template}，${project.access}。`;
  });
  get('reset').addEventListener('click', () => {
    project = null;
    get('settings').reset();
    get('create').reset();
    get('settings').hidden = true;
    get('create').hidden = false;
    get('status').textContent = '';
    get('name').focus({ preventScroll: true });
  });
})();
