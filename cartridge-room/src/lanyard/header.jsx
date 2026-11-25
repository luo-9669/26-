import { createRoot } from 'react-dom/client';
import Lanyard from './Lanyard';
import doll from '../../assets/story/invite-visor-cutout.webp';
import strap from './band.png';

const button = document.getElementById('nav-resume');
const anchor = button.parentElement;
const host = document.getElementById('lanyard');
const dialog = document.getElementById('resume-dialog');
let root;
let captured = false;
let closeTimer;
let releasedAt = -Infinity;
function scheduleClose() {
  clearTimeout(closeTimer);
  if (!captured) closeTimer = setTimeout(close, Math.max(160, 1600 - (performance.now() - releasedAt)));
}

function open() {
  clearTimeout(closeTimer);
  if (root || dialog.open) return;
  host.hidden = false;
  root = createRoot(host);
  root.render(<>
    <Lanyard anchorElement={button} frontImage={doll} cutoutAspect={645 / 1280} imageFit="contain"
      strapImage={strap} anchor="center" size={0.59}
      strapLength={0.31} damping={0.84} breeze={0} />
    <div className="lanyard-fallback">
      <span className="lanyard-fallback-strap" style={{ backgroundImage: 'url(' + strap + ')' }} />
      <img src={doll} alt="" />
    </div>
  </>);
}
export function close() {
  clearTimeout(closeTimer);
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
