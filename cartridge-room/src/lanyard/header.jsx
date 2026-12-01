import { createRoot } from 'react-dom/client';
import Lanyard from './Lanyard';
import workDoll from '../../assets/story/invite-work.webp';
import offDutyDoll from '../../assets/story/invite-off-duty.webp';
import strapStencil from './band.png';
import './avatar-gaze';

const button = document.getElementById('nav-ai-mode');
const cassette = button.querySelector('.mode-cassette');
const anchor = button.parentElement;
const host = document.getElementById('lanyard');
const dialog = document.getElementById('resume-dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const paletteObserver = new MutationObserver(renderBadge);
const pullDistance = 48;
let root, pull, closeTimer;
let flatPreview = false;
let suppressModeClick = false;
let releasedAt = -Infinity;

function scheduleClose() {
  clearTimeout(closeTimer);
  if (!pull) closeTimer = setTimeout(close, Math.max(160, 1600 - (performance.now() - releasedAt)));
}

function renderBadge() {
  if (!root) return;
  const style = getComputedStyle(button);
  const printColors = ['--interview-highlight', '--interview-base'].map(name => style.getPropertyValue(name).trim());
  const night = document.documentElement.dataset.siteMode === 'overtime';
  const doll = night ? offDutyDoll : workDoll;
  root.render(<>
    {!flatPreview && !reduced.matches && <Lanyard anchorElement={cassette} frontImage={doll} cutoutAspect={512 / 640} imageFit="contain"
      strapImage={strapStencil} strapPrintColors={printColors} anchor="center" size={0.59}
      strapLength={0.31} damping={0.84} breeze={0} />}
    <div className="lanyard-fallback">
      <span className="lanyard-fallback-strap" style={{ '--strap-stencil': 'url(' + strapStencil + ')' }} />
      <img className="lanyard-fallback-grip" src={doll} width="512" height="640" alt="" draggable="false" />
    </div>
    <span className="lanyard-hint">{night ? '下拉上班' : '下拉下班'}</span>
  </>);
}

function open(useFallback = false) {
  clearTimeout(closeTimer);
  if (dialog.open) dialog.close();
  if (root) {
    if (useFallback && !flatPreview) { flatPreview = true; renderBadge(); }
    return;
  }
  flatPreview = useFallback;
  host.hidden = false;
  root = createRoot(host);
  paletteObserver.observe(document.documentElement, { attributeFilter: ['data-site-mode'] });
  paletteObserver.observe(document.body, { attributeFilter: ['data-phase', 'data-reading-ai'] });
  paletteObserver.observe(document.getElementById('project-directory'), { attributeFilter: ['hidden'] });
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
  paletteObserver.disconnect();
  releasePull();
  host.hidden = true;
  root?.unmount();
  root = null;
}

function beginPull(event) {
  if (!event.isPrimary || event.button !== 0 || pull) return;
  suppressModeClick = false;
  const fromButton = button.contains(event.target);
  const target = fromButton ? button : event.target.closest('.lanyard-hit, .lanyard-band-hit, .lanyard-fallback-grip, .lanyard-fallback-strap');
  if (!target) return;
  const physical = target.matches('.lanyard-hit, .lanyard-band-hit');
  if (physical && !target.hasPointerCapture(event.pointerId)) return;
  if (fromButton) open(event.pointerType === 'touch');
  clearTimeout(closeTimer);
  target.setPointerCapture(event.pointerId);
  pull = { id: event.pointerId, x: event.clientX, y: event.clientY, target, fromButton, physical, fired: false };
  host.setAttribute('data-dragging', '');
}

function movePull(event) {
  if (pull?.id !== event.pointerId) return;
  const dx = event.clientX - pull.x;
  const dy = event.clientY - pull.y;
  if (pull.fromButton && Math.hypot(dx, dy) > 8) {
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
  if (event.key === 'Escape' && root && !dialog.open) {
    close();
    event.stopImmediatePropagation();
  }
}, true);
window.addEventListener('blur', close);
reduced.addEventListener('change', renderBadge);
