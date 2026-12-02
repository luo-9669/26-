(() => {
  const root = document.querySelector('.workflow');
  const buttons = [...root.querySelectorAll('[data-thread]')];
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const get = id => document.getElementById(`wf-${id}`);
  const paper = root.querySelector('.wf-paper');
  const prd = get('prd');
  const prdFrame = prd.querySelector('iframe');
  const embeddedSkillDocument = prdFrame.dataset.skillSrc.startsWith('data:');
  const desktop = root.querySelector('.wf-desktop');
  const browserPane = root.querySelector('.wf-browser');
  const narrow = matchMedia('(max-width: 680px)');
  const sidebarToggle = get('sidebar-toggle');
  const localPage = get('local-page');
  const localContent = get('local-content');
  const localToggle = get('local-toggle');
  const localClose = get('local-close');
  const localExpand = get('local-expand');
  let embeddedSkillMarkup;
  let current;
  let readingStart;
  let campaignFrame;
  let campaignMarkup;
  let pageInView = false;

  get('local-address').textContent = (location.host || '本地文件') + '/jogg-black-friday.html';
  function sendVisibility() {
    const visible = !localPage.hidden && !document.hidden && !localPage.inert
      && (pageInView || document.fullscreenElement === localPage) && !prd.open;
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
  prd.addEventListener('close', sendVisibility);

  function positionReadingStart() {
    if (!readingStart || !paper.clientHeight) return;
    const padding = parseFloat(getComputedStyle(paper).paddingTop);
    let top = readingStart.getBoundingClientRect().top;
    const prompt = readingStart.previousElementSibling;
    if (prompt?.classList.contains('wf-bubble')) {
      const promptTop = prompt.getBoundingClientRect().top;
      if (top - promptTop <= paper.clientHeight * .28) top = promptTop;
    }
    paper.scrollTop += top - paper.getBoundingClientRect().top - padding;
    readingStart = null;
  }
  // A direct link can select a chat before the portfolio reader becomes visible.
  new ResizeObserver(positionReadingStart).observe(paper);

  const draft = get('draft');
  const submit = get('submit');
  const picker = get('picker');
  const chats = buttons.map(() => ({ draft: '', messages: [] }));

  function updateComposer() {
    submit.disabled = !draft.value.trim();
  }
  function setSidebar(open) {
    if (open && !localPage.hidden) setLocalPage(false);
    desktop.dataset.sidebar = open ? 'open' : 'closed';
    sidebarToggle.setAttribute('aria-expanded', String(open));
    sidebarToggle.setAttribute('aria-label', open ? '收起侧边栏' : '展开侧边栏');
    browserPane.inert = narrow.matches && open;
    localPage.inert = browserPane.inert;
    sendVisibility();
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
    const changed = current !== index;
    current = index;
    draft.value = chats[index].draft;
    setPicker(false);
    if (prd.open) prd.close();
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
    if (embeddedSkillDocument) {
      for (const link of panel.querySelectorAll('a[data-skill-file]')) {
        link.href = skillDocumentSource() + link.hash;
      }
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
  function skillDocumentSource() {
    const source = prdFrame.dataset.skillSrc;
    if (!source.startsWith('data:')) return source;
    // Large documents embedded in the offline portfolio exceed iframe URL limits.
    const bytes = decodeEmbeddedPage(source);
    embeddedSkillMarkup = new TextDecoder().decode(bytes)
      .replace('<head>', '<head><base href="about:srcdoc">');
    const url = URL.createObjectURL(new Blob([bytes], { type: 'text/html;charset=utf-8' }));
    prdFrame.dataset.skillSrc = url;
    return url;
  }

  paper.addEventListener('click', event => {
    const link = event.target.closest('[data-skill-file], [data-image-preview]');
    if (!link) return;
    if (link.matches('a')) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }
    let title, src;
    if (link.hasAttribute('data-image-preview')) {
      const image = link.querySelector('img');
      title = image?.alt || link.textContent.trim();
      src = image?.currentSrc || image?.src || link.href;
    } else {
      title = link.textContent.trim();
      src = link.href;
    }
    get('prd-title').textContent = title;
    prdFrame.title = title;
    prdFrame.onload = null;
    if (embeddedSkillMarkup && link.hasAttribute('data-skill-file')) {
      // An inline reader can receive the first click as soon as its contents appear.
      const section = 'about:srcdoc' + link.hash;
      if (prdFrame.contentDocument?.URL.startsWith('about:srcdoc')) {
        prdFrame.contentWindow.location.replace(section);
      } else {
        prdFrame.onload = () => {
          prdFrame.onload = null;
          prdFrame.contentWindow.location.replace(section);
        };
        prdFrame.srcdoc = embeddedSkillMarkup;
      }
    } else {
      prdFrame.contentWindow.location.replace(src);
    }
    prd.showModal();
    sendVisibility();
  });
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
    updateComposer();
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
