import strapStencil from './band.png';
import './avatar-gaze';

const button = document.getElementById('nav-ai-mode');
const cassette = button.querySelector('.mode-cassette');
const anchor = button.parentElement;
const host = document.getElementById('lanyard');
const dialog = document.getElementById('resume-dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const modeObserver = new MutationObserver(renderBadge);
// The black strap artwork has transparent lettering that reveals this ink.
const strapInk = '#fff';
const pullDistance = 48;
const sceneSlot = host.querySelector('.lanyard-scene');
const strap = host.querySelector('.lanyard-fallback-strap');
const grip = host.querySelector('.lanyard-fallback-grip');
const hint = host.querySelector('.lanyard-hint');
const sceneUrl = document.currentScript.dataset.scene;
let scene, sceneRequest, pull, closeTimer;
let opened = false;
let flatPreview = false;
let suppressModeClick = false;
let releasedAt = -Infinity;

function scheduleClose() {
  clearTimeout(closeTimer);
  if (!pull) closeTimer = setTimeout(close, Math.max(160, 1600 - (performance.now() - releasedAt)));
}

function renderBadge() {
  if (!opened) return;
  const night = document.documentElement.dataset.siteMode === 'overtime';
  const doll = night ? grip.dataset.rest : grip.dataset.work;
  grip.src = doll;
  hint.textContent = night ? '下拉上班' : '下拉下班';
  if (flatPreview || reduced.matches) {
    scene?.unmount();
    scene = null;
    return;
  }
  if (!window.PlayroomScene) {
    if (!sceneRequest) {
      sceneRequest = document.createElement('script');
      sceneRequest.src = sceneUrl;
      sceneRequest.onload = renderBadge;
      sceneRequest.onerror = () => { sceneRequest.remove(); sceneRequest = null; };
      document.head.append(sceneRequest);
    }
    return;
  }
  scene ??= window.PlayroomScene.mount(sceneSlot);
  scene.render({
    anchorElement: cassette, frontImage: doll, cutoutAspect: 512 / 640, imageFit: 'contain',
    strapImage: strapStencil, strapPrintColors: [strapInk], anchor: 'center', size: .59,
    strapLength: .31, damping: .84, breeze: 0,
  });
}

function open(useFallback = false) {
  clearTimeout(closeTimer);
  if (dialog.open) dialog.close();
  if (opened) {
    if (useFallback && !flatPreview) { flatPreview = true; renderBadge(); }
    return;
  }
  opened = true;
  flatPreview = useFallback;
  host.hidden = false;
  strap.style.backgroundImage = 'url(' + strapStencil + ')';
  strap.style.backgroundColor = strapInk;
  modeObserver.observe(document.documentElement, { attributeFilter: ['data-site-mode'] });
  renderBadge();
}

function releasePull() {
  const previous = pull;
  pull = null;
  if (previous?.target.hasPointerCapture(previous.id)) previous.target.releasePointerCapture(previous.id);
  host.removeAttribute('data-dragging');
  host.removeAttribute('data-pulled');
  host.style.removeProperty('--lanyard-travel');
}

export function close() {
  clearTimeout(closeTimer);
  modeObserver.disconnect();
  releasePull();
  host.hidden = true;
  opened = false;
  scene?.unmount();
  scene = null;
}

function beginPull(event) {
  if (!event.isPrimary || event.button !== 0 || pull) return;
  suppressModeClick = false;
  const fromTrigger = button.contains(event.target) || event.target.matches('.mode-cord');
  const target = fromTrigger ? button : event.target.closest('.lanyard-hit, .lanyard-band-hit, .lanyard-fallback-grip, .lanyard-fallback-strap');
  if (!target) return;
  const physical = target.matches('.lanyard-hit, .lanyard-band-hit');
  if (physical && !target.hasPointerCapture(event.pointerId)) return;
  if (fromTrigger) open(event.pointerType === 'touch');
  clearTimeout(closeTimer);
  target.setPointerCapture(event.pointerId);
  pull = { id: event.pointerId, x: event.clientX, y: event.clientY, target, fromTrigger, physical, fired: false };
  host.setAttribute('data-dragging', '');
}

function movePull(event) {
  if (pull?.id !== event.pointerId) return;
  const dx = event.clientX - pull.x;
  const dy = event.clientY - pull.y;
  if (pull.fromTrigger && Math.hypot(dx, dy) > 8) {
    suppressModeClick = true;
    if (dy > 8 && !flatPreview) open(true);
  }
  if (!pull.physical) {
    host.style.setProperty('--lanyard-travel', `${Math.max(0, Math.min(96, dy * .82))}px`);
  }
  if (!pull.fired && dy >= pullDistance && dy > Math.abs(dx)) {
    pull.fired = true;
    host.setAttribute('data-pulled', '');
    host.dispatchEvent(new Event('playroom:mode-pull'));
  }
}

function endPull(event) {
  if (pull?.id !== event.pointerId) return;
  if (event.type === 'pointerup') movePull(event);
  releasePull();
  releasedAt = performance.now();
  if (event.pointerType === 'touch' || !anchor.contains(document.elementFromPoint(event.clientX, event.clientY))) scheduleClose();
}

anchor.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') open(); });
anchor.addEventListener('pointerleave', scheduleClose);
anchor.addEventListener('pointerdown', beginPull);
anchor.addEventListener('pointermove', movePull);
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) anchor.addEventListener(type, endPull);
button.addEventListener('click', event => {
  if (event.detail && suppressModeClick) {
    suppressModeClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);
button.addEventListener('focus', () => { if (button.matches(':focus-visible')) open(); });
button.addEventListener('blur', () => { if (!pull && !anchor.matches(':hover')) close(); });
button.addEventListener('keydown', event => {
  if (event.key !== 'ArrowDown') return;
  event.preventDefault();
  if (!event.repeat) { open(); host.dispatchEvent(new Event('playroom:mode-pull')); }
});
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && opened && !dialog.open) {
    close();
    event.stopImmediatePropagation();
  }
}, true);
window.addEventListener('blur', close);
reduced.addEventListener('change', renderBadge);
