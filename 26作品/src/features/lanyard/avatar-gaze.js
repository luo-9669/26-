const avatar = document.querySelector('[data-gaze-avatar]');
const pose = avatar.querySelector('[data-gaze-pose]');
const tracking = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
const sectorAngle = Math.PI / 4;
let frame = 0;
let facing = null;
let pointerX, pointerY;

function rest() {
  cancelAnimationFrame(frame);
  frame = 0;
  facing = null;
  pose.removeAttribute('data-turned');
  pose.style.removeProperty('background-position');
}

function lookAtPointer() {
  frame = 0;
  const { left, top, width, height } = avatar.getBoundingClientRect();
  if (!width) return;
  const dx = pointerX - left - width / 2;
  const dy = pointerY - top - height / 2;
  if (Math.hypot(dx, dy) <= width * .16) { rest(); return; }

  const angle = Math.atan2(dy, dx);
  // Keep the current pose through a small overlap at the edge of each sector.
  if (facing !== null && Math.cos(angle - facing) > Math.cos(sectorAngle / 2 + .09)) return;
  facing = Math.round(angle / sectorAngle) * sectorAngle;
  const column = 1 + Math.round(Math.cos(facing));
  const row = 1 + Math.round(Math.sin(facing));
  pose.style.backgroundPosition = `${column * 50}% ${row * 50}%`;
  pose.setAttribute('data-turned', '');
}

function follow(event) {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (!frame) frame = requestAnimationFrame(lookAtPointer);
}

function syncTracking() {
  avatar.toggleAttribute('data-tracking', tracking.matches);
  if (tracking.matches) window.addEventListener('pointermove', follow, { passive: true });
  else window.removeEventListener('pointermove', follow);
  rest();
}

window.addEventListener('blur', rest);
window.addEventListener('resize', rest);
document.documentElement.addEventListener('pointerleave', rest);
document.addEventListener('visibilitychange', () => { if (document.hidden) rest(); });
tracking.addEventListener('change', syncTracking);
syncTracking();
