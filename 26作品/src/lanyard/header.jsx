import { createRoot } from 'react-dom/client';
import Lanyard from './Lanyard';
import doll from '../../assets/story/invite-visor-cutout.webp';
import strapStencil from './band.png';

const button = document.getElementById('nav-resume');
const anchor = button.parentElement;
const host = document.getElementById('lanyard');
const dialog = document.getElementById('resume-dialog');
const paletteObserver = new MutationObserver(renderBadge);
let root;
let captured = false;
let closeTimer;
let releasedAt = -Infinity;
function scheduleClose() {
  clearTimeout(closeTimer);
  if (!captured) closeTimer = setTimeout(close, Math.max(160, 1600 - (performance.now() - releasedAt)));
}

function renderBadge() {
  const style = getComputedStyle(button);
  const printColors = ['--interview-highlight', '--interview-base'].map(name => style.getPropertyValue(name).trim());
  root.render(<>
    <Lanyard anchorElement={button} frontImage={doll} cutoutAspect={645 / 1280} imageFit="contain"
      strapImage={strapStencil} strapPrintColors={printColors} anchor="center" size={0.59}
      strapLength={0.31} damping={0.84} breeze={0} />
    <div className="lanyard-fallback">
      <span className="lanyard-fallback-strap" style={{ '--strap-stencil': 'url(' + strapStencil + ')' }} />
      <img src={doll} alt="" />
    </div>
  </>);
}
function open() {
  clearTimeout(closeTimer);
  if (root || dialog.open) return;
  host.hidden = false;
  root = createRoot(host);
  paletteObserver.observe(document.documentElement, { attributeFilter: ['data-site-mode'] });
  paletteObserver.observe(document.body, { attributeFilter: ['data-phase', 'data-reading-ai'] });
  paletteObserver.observe(document.getElementById('project-directory'), { attributeFilter: ['hidden'] });
  renderBadge();
}
export function close() {
  clearTimeout(closeTimer);
  paletteObserver.disconnect();
  captured = false;
  host.hidden = true;
  root?.unmount();
  root = null;
}
anchor.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') open(); });
anchor.addEventListener('pointerleave', scheduleClose);
host.addEventListener('gotpointercapture', () => { captured = true; });
host.addEventListener('lostpointercapture', event => {
  captured = false;
  releasedAt = performance.now();
  if (!anchor.contains(document.elementFromPoint(event.clientX, event.clientY))) scheduleClose();
});
button.addEventListener('focus', () => { if (button.matches(':focus-visible')) open(); });
button.addEventListener('blur', () => { if (!captured && !anchor.matches(':hover')) close(); });
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && root && !dialog.open) {
    close();
    event.stopImmediatePropagation();
  }
}, true);
