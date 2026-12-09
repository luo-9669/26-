import confetti from 'canvas-confetti';

// Timing and scale follow jogg-web-ui's useCreditReveal.
function revealFrame(elapsed) {
  if (elapsed < 300) {
    const t = elapsed / 300;
    const size = 1 + .3 * (1 - (1 - t) ** 3);
    return { phase: 'enlarge', progress: 0, opacity: t, x: size, y: size };
  }
  if (elapsed < 1500) {
    const t = (elapsed - 300) / 1200;
    return { phase: 'count', progress: 1 - (1 - t) ** 3, opacity: 1, x: 1.3, y: 1.3 };
  }
  if (elapsed < 1800) {
    const p = Math.min(1, (elapsed - 1500) / 255);
    const size = 1.3 + .7 * (1 - (1 - p) ** 2);
    const stretch = Math.sin(p * Math.PI * 3) * Math.sin(p * Math.PI) * .07;
    return { phase: 'inflate', progress: 1, opacity: 1, x: size + stretch, y: size - stretch };
  }
  const t = Math.min(1, (elapsed - 1800) / 200);
  const size = 1 + (1 - t) ** 2 * Math.cos(t * Math.PI * 2);
  return { phase: 'settle', progress: 1, opacity: 1 - t, x: size, y: size };
}

function buildReels({ label, base }) {
  const finalText = label.textContent;
  const digits = String(base).padStart(finalText.replaceAll(',', '').length, ' ');
  const accessible = document.createElement('span');
  accessible.className = 'credit-final';
  accessible.textContent = finalText;
  const reels = document.createElement('span');
  reels.className = 'credit-reels';
  reels.setAttribute('aria-hidden', 'true');
  const tracks = [];
  let index = 0;
  for (const char of finalText) {
    const slot = document.createElement('span');
    if (char === ',') {
      slot.textContent = char;
      slot.className = 'credit-comma';
      slot.toggleAttribute('data-leading', !digits.slice(0, index).trim());
    } else {
      const initial = digits[index++];
      const start = Number(initial);
      const distance = 20 + (Number(char) - start + 10) % 10;
      const track = document.createElement('span');
      track.className = 'credit-track';
      track.textContent = Array.from({ length: start + distance + 1 }, (_, i) => i % 10).join('\n');
      slot.className = 'credit-digit';
      slot.toggleAttribute('data-leading', initial === ' ');
      slot.append(track);
      tracks.push({ track, start, distance });
    }
    reels.append(slot);
  }
  label.replaceChildren(accessible, reels);
  return tracks;
}

export function createCreditReveal(pricing) {
  const plans = pricing.querySelector('#plans');
  const shade = pricing.querySelector('#credit-shade');
  const ribbons = pricing.querySelector('#credit-ribbons');
  let amounts = [];
  let tracks = [];
  let elapsed = 0;
  let cannon;

  function burst() {
    const viewport = plans.getBoundingClientRect();
    const left = Math.max(0, viewport.left);
    const right = Math.min(innerWidth, viewport.right);
    ribbons.hidden = false;
    const effect = confetti.create(ribbons, { resize: true, useWorker: false, disableForReducedMotion: true });
    cannon = effect;
    let completion;
    for (const { panel } of amounts) {
      const box = panel.getBoundingClientRect();
      const top = Math.max(0, box.top, viewport.top);
      const bottom = Math.min(innerHeight, box.bottom, viewport.bottom);
      if (bottom <= top) continue;
      for (const [x, angle] of [[box.left - 4, 135], [box.right + 4, 45]]) {
        if (x < left || x > right) continue;
        completion = effect({
          origin: { x: x / innerWidth, y: (top + (bottom - top) * .55) / innerHeight }, angle,
          particleCount: 13, spread: 48, startVelocity: 15, gravity: .7, decay: .91,
          ticks: 36, scalar: .8, shapes: ['square'], colors: ['#2E5CFF', '#0DCBF7', '#8D4EDA', '#37D4CF'],
        });
      }
    }
    Promise.resolve(completion).then(() => {
      if (cannon !== effect) return;
      ribbons.hidden = true;
      cannon = undefined;
    });
  }

  function finishNumbers() {
    for (const { label, credits, metrics } of amounts) {
      label.textContent = credits.toLocaleString('en-US');
      updateMetrics(metrics, credits);
    }
    amounts = [];
    tracks = [];
    delete pricing.dataset.creditPhase;
    pricing.style.removeProperty('--credit-size');
    pricing.style.removeProperty('--credit-stretch');
    shade.hidden = true;
  }

  function updateMetrics(metrics, credits) {
    for (const { number, perUnit } of metrics) {
      const text = Math.round(credits / perUnit).toLocaleString('en-US');
      if (number.data !== text) number.data = text;
    }
  }

  function advance(delta) {
    if (!amounts.length) return;
    const previous = elapsed;
    elapsed += delta;
    const { phase, progress, opacity, x, y } = revealFrame(elapsed);
    pricing.dataset.creditPhase = phase;
    pricing.style.setProperty('--credit-size', y);
    pricing.style.setProperty('--credit-stretch', x / y);
    shade.style.opacity = opacity;
    for (const { track, start, distance } of tracks) {
      track.style.transform = 'translateY(-' + (start + distance * progress) + 'em)';
    }
    for (const { base, credits, metrics } of amounts) {
      updateMetrics(metrics, base + Math.round((credits - base) * progress));
    }
    if (previous < 1800 && elapsed >= 1800) burst();
    if (elapsed >= 2000) finishNumbers();
  }

  function start(paidAmounts) {
    if (!paidAmounts.length) return;
    amounts = paidAmounts;
    tracks = amounts.flatMap(buildReels);
    elapsed = 0;
    shade.hidden = false;
    advance(0);
    // A short embedded viewport can put the credited cards below the fold.
    const box = amounts[0].panel.getBoundingClientRect();
    const excess = box.top + Math.min(box.height, pricing.clientHeight * .6) + 12 - pricing.clientHeight;
    if (excess > 0) pricing.scrollTop += Math.ceil(excess);
  }

  function cancel() {
    if (amounts.length) finishNumbers();
    cannon?.reset();
    cannon = undefined;
    ribbons.hidden = true;
  }
  return { start, advance, cancel, get running() { return amounts.length > 0; } };
}
