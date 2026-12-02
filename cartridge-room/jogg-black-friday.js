import { createCreditReveal } from './src/jogg/credit-reveal.js';

(function campaign() {
  const byId = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const embedded = window.parent !== window;
  const format = number => number.toLocaleString('en-US');
  const cursor = byId('demo-cursor');
  const creditReveal = createCreditReveal(byId('pricing'));
  const sequence = [
    { screen: 'lottery', target: byId('spin'), wait: 1950 },
    { screen: 'reward', target: byId('claim'), wait: 2050 },
    { screen: 'pricing', target: byId('monthly'), wait: 2600 },
    { screen: 'pricing', target: byId('yearly'), wait: 1350 },
  ];
  let page = 'home';
  let sheet = 'lottery';
  let returnFromRules = '';
  let opener;
  let won = false;
  let rewardPending = false;
  let period = 'yearly';
  let wheelAnimation;
  let visible = !embedded;
  let active = false;
  let automatic = !reduced.matches;
  let step = 0;
  let elapsed = 0;
  let previousTime = 0;
  let frame = 0;
  let from = { x: .78, y: .76 };

  const clockDigits = all('.countdown').map(clock => ['Days', 'Hours', 'Minutes', 'Seconds'].map(label => {
    const part = document.createElement('span');
    part.className = 'clock-part';
    const digits = [document.createElement('i'), document.createElement('i')];
    const caption = document.createElement('small');
    caption.textContent = label;
    part.append(...digits, caption);
    clock.append(part);
    return digits;
  }));
  // Elapsed time in the archived session, starting at the first frame of the reference.
  let remaining = 3 * 86400 + 3600 + 19 * 60 + 42;
  let clockTimer;
  function drawClock() {
    const parts = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24,
      Math.floor(remaining / 60) % 60, remaining % 60].map(value => String(value).padStart(2, '0'));
    for (const clock of clockDigits) {
      clock.forEach((digits, index) => digits.forEach((digit, i) => digit.textContent = parts[index][i]));
    }
  }
  drawClock();

  const galleries = {
    avatars: ['Zoe', 'Fiona', 'Irvin', 'Harold', 'Joseph', 'Henry'],
    examples: ['Education', 'Training', 'SaaS', 'Marketing', 'Medical', 'Financial'],
  };
  for (const gallery of all('[data-gallery]')) {
    galleries[gallery.dataset.gallery].forEach((label, index) => {
      const figure = document.createElement('figure');
      figure.style.setProperty('--position', (index * 20) + '%');
      const caption = document.createElement('figcaption');
      caption.textContent = label;
      figure.append(caption);
      gallery.append(figure);
    });
  }

  const plans = [
    { id: 'free', name: 'Free', note: 'No credit card required', credits: 200, action: 'Start for Free', duration: '3 min' },
    { id: 'starter', name: 'Starter', yearly: 24, monthly: 29, credits: 12000, duration: '30 min' },
    { id: 'creator', name: 'Creator 1', yearly: 40.66, monthly: 49, credits: 22000, duration: '30 min' },
    { id: 'team', name: 'Team', yearly: 215, credits: 110000, note: 'Includes 2 seats', duration: '60 min' },
    { id: 'business', name: 'Business', note: 'Best offers for JoggAI partners', action: 'Contact sales', duration: '60+ min' },
  ];
  function renderPlans() {
    creditReveal.cancel();
    const yearly = period === 'yearly';
    const unit = yearly ? 'year' : 'month';
    byId('pricing').dataset.period = period;
    byId('monthly').setAttribute('aria-pressed', String(!yearly));
    byId('yearly').setAttribute('aria-pressed', String(yearly));
    const paidAmounts = [];
    const cards = [];
    for (const plan of plans) {
      if (plan.id === 'team' && !yearly) continue;
      const card = byId('plan-template').content.firstElementChild.cloneNode(true);
      const find = selector => card.querySelector(selector);
      const paid = plan[period] !== undefined;
      const price = paid ? '$' + plan[period] : plan.id === 'business' ? 'Enterprise' : '$0';
      const base = paid ? plan.credits * (yearly ? 12 : 1) : plan.credits;
      const credits = paid ? Math.round(base * 1.5) : base;
      const note = plan.note || 'Renews ' + period + '. Cancel anytime.';
      card.dataset.kind = plan.id;
      card.toggleAttribute('data-boost', paid);
      find('.plan-heading span').textContent = plan.name;
      find('.popular').hidden = plan.id !== 'creator';
      find('.plan-price strong').textContent = price;
      find('.plan-price span').textContent = paid ? '/mo' : '';
      find('.plan-note').textContent = note;
      const credit = find('.credit-box strong');
      credit.textContent = base === undefined ? 'Custom' : format(credits);
      find('.boost-badge').hidden = !paid;
      find('.credit-box div > span').textContent = paid ? 'credits / ' + unit : base ? 'credits' : 'credits & seats';
      const uses = [[100, 'min', 'Avatar Video']];
      if (plan.id !== 'free') uses.push([1200, 'videos', 'Seedance 2.5 (10s)']);
      const metrics = [];
      for (const [perUnit, suffix, label] of uses) {
        const item = document.createElement('span');
        const sub = document.createElement('small');
        const value = paid ? format(Math.round(credits / perUnit)) : plan.id === 'free' ? '1' : 'Custom';
        const number = document.createTextNode(value);
        sub.textContent = label;
        item.append(base ? '≈ ' : '', number, ' ' + suffix, sub);
        find('.usage').append(item);
        if (paid) metrics.push({ number, perUnit });
      }
      if (paid) paidAmounts.push({ label: credit, panel: find('.credit-box'), base, credits, metrics });
      find('.credit-box > small').textContent = paid ? (yearly ? 'Annual credits granted upfront' : 'Credits granted monthly') : base ? 'Free credits valid for 31 days' : 'Volume credit rollover';
      find('.benefits p').textContent = 'Maximum Video Duration: ' + plan.duration;
      const action = find('.plan-action');
      action.textContent = plan.action || 'Subscribe';
      action.addEventListener('click', () => {
        opener = action;
        byId('plan-name').textContent = plan.name;
        byId('plan-description').textContent = paid ? `${price}/mo · ${format(credits)} credits per ${unit}. ${note}` : `${price} · ${note}.`;
        sheet = 'plan-summary';
        render(byId('plan-summary').querySelector('button'));
      });
      cards.push(card);
    }
    byId('plans').replaceChildren(...cards);
    return paidAmounts;
  }

  function render(focusTarget) {
    if (page !== 'pricing' || sheet) creditReveal.cancel();
    for (const id of ['home', 'pricing']) {
      byId(id).hidden = page !== id;
      byId(id).inert = Boolean(sheet);
    }
    byId('overlay').hidden = !sheet;
    for (const dialog of all('#overlay > section')) dialog.hidden = dialog.id !== sheet;
    document.body.dataset.screen = wheelAnimation ? 'spinning' : sheet || page;
    if (!automatic && focusTarget) focusTarget.focus({ preventScroll: true });
    schedule();
  }
  function clearSpin() {
    if (wheelAnimation) {
      wheelAnimation.onfinish = null;
      wheelAnimation.cancel();
      wheelAnimation = undefined;
    }
    byId('spin').disabled = byId('go').disabled = false;
    byId('spin-status').textContent = '';
  }
  function spin() {
    if (wheelAnimation || won || sheet !== 'lottery') return;
    byId('spin').disabled = byId('go').disabled = true;
    byId('spin-status').textContent = 'Spinning…';
    // The 50% sector is 45 degrees clockwise from the pointer in Jogg's wheel art.
    wheelAnimation = byId('sectors').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(1755deg)' }], {
      duration: reduced.matches ? 1 : 4000, easing: 'ease', fill: 'both',
    });
    if (!active) wheelAnimation.pause();
    wheelAnimation.onfinish = () => {
      clearSpin();
      won = true;
      rewardPending = true;
      sheet = 'reward';
      render(byId('claim'));
    };
    render();
  }
  byId('spin').addEventListener('click', spin);
  byId('go').addEventListener('click', spin);
  byId('claim').addEventListener('click', () => {
    page = 'pricing';
    sheet = '';
    const paidAmounts = renderPlans();
    render(byId(period));
    if (rewardPending && !reduced.matches) creditReveal.start(paidAmounts);
    rewardPending = false;
    schedule();
  });
  for (const button of all('.billing-switch button')) {
    button.addEventListener('click', () => {
      if (period === button.id) return;
      period = button.id;
      renderPlans();
    });
  }
  for (const button of all('[data-open-offer]')) button.addEventListener('click', () => {
    opener = button;
    sheet = won ? 'reward' : 'lottery';
    render(byId(won ? 'claim' : 'spin'));
  });
  for (const button of all('[data-open-rules]')) button.addEventListener('click', () => {
    clearSpin();
    returnFromRules = sheet;
    if (!sheet) opener = button;
    sheet = 'rules';
    render(byId('back-rules'));
  });
  function dismiss() {
    clearSpin();
    sheet = sheet === 'rules' ? returnFromRules : '';
    const target = sheet ? byId(sheet).querySelector('[data-open-rules]') : opener;
    render(target?.isConnected ? target : byId(page).querySelector('button'));
  }
  for (const button of all('[data-dismiss], #back-rules')) button.addEventListener('click', dismiss);
  document.querySelector('.pricing-close').addEventListener('click', () => {
    page = 'home';
    render(document.querySelector('.home-banner'));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (sheet) dismiss();
      else if (page === 'pricing') document.querySelector('.pricing-close').click();
      else if (embedded) parent.postMessage({ type: 'jogg-close-page' }, '*');
    }
  });

  // A single driver moves the pointer in this document's viewport and invokes the actual button.
  function schedule() {
    if (!active || frame) return;
    if (!creditReveal.running && !(automatic && sequence[step]?.screen === document.body.dataset.screen)) {
      previousTime = 0;
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (!active) return;
    const delta = previousTime ? now - previousTime : 0;
    previousTime = now;
    creditReveal.advance(delta);
    const action = sequence[step];
    if (automatic && action?.screen === document.body.dataset.screen) {
      elapsed += delta;
      let bounds = action.target.getBoundingClientRect();
      if (action.screen === 'pricing' && elapsed >= action.wait && bounds.top < 0) {
        byId('pricing').scrollTop += bounds.top - 12;
        bounds = action.target.getBoundingClientRect();
      }
      const targetX = bounds.left + bounds.width * .54;
      const targetY = bounds.top + bounds.height * .53;
      const t = reduced.matches ? Number(elapsed >= action.wait) : Math.max(0, Math.min(1, (elapsed - action.wait) / 850));
      const ease = t * t * (3 - 2 * t);
      const x = from.x * innerWidth * (1 - ease) + targetX * ease;
      const y = from.y * innerHeight * (1 - ease) + targetY * ease - Math.sin(t * Math.PI) * Math.min(16, innerHeight * .035);
      cursor.hidden = false;
      cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
      const pressing = elapsed >= action.wait + 880;
      cursor.classList.toggle('pressing', pressing);
      action.target.toggleAttribute('data-press', pressing);
      if (elapsed >= action.wait + 1110) {
        action.target.removeAttribute('data-press');
        cursor.classList.remove('pressing');
        from = { x: targetX / innerWidth, y: targetY / innerHeight };
        step++;
        elapsed = previousTime = 0;
        action.target.click();
        if (step === sequence.length) takeOver();
      }
    }
    schedule();
  }
  function takeOver() {
    automatic = false;
    cursor.hidden = true;
    cursor.classList.remove('pressing');
    sequence[step]?.target.removeAttribute('data-press');
    document.body.dataset.control = 'manual';
  }
  // Programmatic clicks never enter these trusted visitor input paths.
  for (const type of ['pointerdown', 'keydown', 'wheel']) {
    document.addEventListener(type, event => { if (event.isTrusted) takeOver(); }, { capture: true, passive: true });
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      creditReveal.cancel();
      takeOver();
      wheelAnimation?.finish();
    }
  });
  function syncVisibility() {
    const next = visible && !document.hidden;
    if (active === next) return;
    active = next;
    previousTime = 0;
    clearInterval(clockTimer);
    if (active) {
      clockTimer = setInterval(() => { remaining = Math.max(0, remaining - 1); drawClock(); }, 1000);
      wheelAnimation?.play();
      schedule();
    } else {
      wheelAnimation?.pause();
      cancelAnimationFrame(frame);
      frame = 0;
      cursor.hidden = true;
    }
  }
  addEventListener('message', event => {
    if (!embedded || event.source !== parent) return;
    if (event.data?.type === 'jogg-user-replay') {
      automatic = true;
      document.body.dataset.control = 'demo';
      schedule();
      return;
    }
    if (event.data?.type !== 'jogg-page-visible') return;
    visible = event.data.visible === true;
    syncVisibility();
  });
  document.addEventListener('visibilitychange', syncVisibility);
  document.body.dataset.control = automatic ? 'demo' : 'manual';
  render();
  syncVisibility();
  if (embedded) parent.postMessage({ type: 'jogg-page-ready' }, '*');
})();
