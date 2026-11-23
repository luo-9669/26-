(() => {
  const root = document.querySelector('.workflow');
  const stages = [
    ['avatar 页面里，编辑look的点击数据怎么样', ''],
    ['创建项目，哪一步可以省？', '把三种创建路径排在一起，看清哪些决定必须现在做，哪些可以留到进入工作区之后。'],
    ['用户在哪一步离开？', '沿着同一批用户的创建路径，看每一步剩下多少人，用数据确定先改哪里。'],
    ['新建项目，只填一个名称。', '把竞品提供的思路和漏斗暴露的问题放在一起，画出一个更短的创建流程。'],
    ['把这张设计稿写成代码。', '用 Codex 实现创建和配置两个状态。在右侧输入名称，进入项目后再选择模板与权限。']
  ];
  const buttons = [...root.querySelectorAll('[data-thread]')];
  const panels = [...root.querySelectorAll('.wf-panel')];
  const get = id => document.getElementById(`wf-${id}`);
  const paper = root.querySelector('.wf-paper');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current;
  let timer;

  const draft = get('draft');
  const submit = get('submit');
  const picker = get('picker');
  const chats = buttons.map(() => ({ draft: '', messages: [] }));
  let playing = false;

  function updateComposer() {
    submit.dataset.playing = String(playing);
    submit.disabled = !playing && !draft.value.trim();
    submit.setAttribute('aria-label', playing ? '停止回放' : '发送演示消息');
    submit.title = submit.getAttribute('aria-label');
  }
  function endPlayback() {
    clearTimeout(timer);
    playing = false;
    get('thinking').hidden = true;
    updateComposer();
  }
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
  function playReply(panel) {
    clearTimeout(timer);
    const reply = get('reply');
    const thinking = get('thinking');
    const parts = [...panel.querySelectorAll('[data-part]')];
    const steps = [...new Set(parts.map(part => Number(part.dataset.part)))].sort((a, b) => a - b);
    const animate = !reducedMotion.matches;
    thinking.hidden = !animate;
    reply.hidden = animate;
    parts.forEach(part => part.classList.toggle('wf-pending', animate));
    playing = animate;
    updateComposer();
    if (!animate) return;

    function reveal() {
      const wasAtBottom = paper.scrollHeight - paper.clientHeight - paper.scrollTop <= 4;
      thinking.hidden = true;
      reply.hidden = false;
      const step = steps.shift();
      parts.filter(part => Number(part.dataset.part) === step).forEach(part => {
        part.classList.remove('wf-pending');
        part.animate([{opacity: 0}, {opacity: 1}], {duration: 200});
      });
      if (wasAtBottom) paper.scrollTop = paper.scrollHeight;
      if (steps.length) timer = setTimeout(reveal, 430);
      else endPlayback();
    }
    timer = setTimeout(reveal, 900);
  }

  function show(index) {
    current = index;
    draft.value = chats[index].draft;
    setPicker(false);
    renderMessages();
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      panels[i].hidden = index !== i;
    });
    get('thread-title').textContent = buttons[index].textContent;
    get('title').textContent = stages[index][0];
    get('caption').textContent = stages[index][1];
    get('caption').hidden = index === 0;
    paper.querySelectorAll('details[open]').forEach(detail => detail.open = false);
    paper.scrollTop = 0;
    playReply(panels[index]);
  }
  function select(index) {
    const url = new URL(location.href);
    if (url.searchParams.get('chat') !== buttons[index].dataset.thread) {
      url.searchParams.set('chat', buttons[index].dataset.thread);
      url.hash = 'ai-prototype';
      history.pushState(null, '', url);
    }
    show(index);
  }
  function restore() {
    const id = new URLSearchParams(location.search).get('chat');
    show(Math.max(0, buttons.findIndex(button => button.dataset.thread === id)));
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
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
  document.addEventListener('click', event => {
    if (!get('composer').contains(event.target)) setPicker(false);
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
      if (!playing && !submit.disabled) get('composer').requestSubmit();
    }
  });
  get('composer').addEventListener('submit', event => {
    event.preventDefault();
    if (playing) return endPlayback();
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
