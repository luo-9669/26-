(() => {
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fullTurn = 2 * Math.PI;
  const step = fullTurn / 20;

  class JoggWall extends HTMLElement {
    connectedCallback() {
      // The reader installs each project's markup when its cartridge is selected.
      if (this.columns) { this.observe(); return; }
      const images = Array.from(this.querySelectorAll('img'));
      if (!images.length) return;
      this.replaceChildren();
      this.angle = step * 2;
      this.velocity = this.tiltTarget = 0;
      this.frame = 0;
      this.columns = Array.from({length: 20}, (_, index) => {
        const column = document.createElement('div');
        column.className = 'jogg-column';
        for (let row = 0; row < 2; row++) {
          const button = document.createElement('button');
          const page = (2 * index + row) % images.length;
          const image = images[page].cloneNode();
          button.dataset.page = page;
          image.draggable = false;
          button.type = 'button';
          button.setAttribute('aria-haspopup', 'dialog');
          button.setAttribute('aria-label', '放大查看' + image.alt);
          button.append(image);
          column.append(button);
        }
        this.append(column);
        return {column, tilt: 0};
      });
      this.onpointerdown = event => {
        if (!event.isPrimary || event.button !== 0) return;
        this.drag = {id: event.pointerId, start: event.clientX, last: event.clientX, time: performance.now(), moved: false};
        // Keep the initial button as the click target, even when capturing the pointer.
        const handle = event.target.closest('button') || this;
        handle.setPointerCapture(event.pointerId);
        this.velocity = 0;
        this.skipClick = false;
      };
      this.onpointermove = event => {
        const bounds = this.getBoundingClientRect();
        this.tiltTarget = reduced.matches ? 0 : (0.5 - (event.clientY - bounds.top) / bounds.height) * 16;
        const drag = this.drag;
        if (drag?.id !== event.pointerId) return;
        if (!drag.moved && Math.abs(event.clientX - drag.start) < 6) return;
        if (!drag.moved) {
          drag.moved = true;
          this.setAttribute('data-dragging', '');
        }
        const now = performance.now(), dx = event.clientX - drag.last;
        this.angle -= dx / this.radius;
        this.velocity = -dx * 16 / (Math.max(16, now - drag.time) * this.radius);
        drag.last = event.clientX;
        drag.time = now;
        this.paint();
      };
      this.onpointerup = this.onpointercancel = this.onlostpointercapture = event => {
        if (this.drag?.id !== event.pointerId) return;
        this.skipClick = this.drag.moved || event.type === 'pointercancel';
        this.removeAttribute('data-dragging');
        this.drag = null;
      };
      this.onpointerleave = () => { this.tiltTarget = 0; };
      this.onclick = event => {
        const button = event.target.closest('button');
        if (button && (!this.skipClick || event.detail === 0)) {
          openPortfolioImages({pages: images, index: Number(button.dataset.page), trigger: button});
        }
        this.skipClick = false;
      };
      this.resize = new ResizeObserver(() => this.size());
      this.visible = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(this.frame);
        this.lastTime = 0;
        if (entry.isIntersecting) this.frame = requestAnimationFrame(time => this.tick(time));
      });
      this.observe();
    }
    observe() { this.resize.observe(this); this.visible.observe(this); this.size(); }
    disconnectedCallback() {
      this.resize?.disconnect(); this.visible?.disconnect(); cancelAnimationFrame(this.frame);
    }
    size() {
      const width = clamp(this.clientWidth * 0.217, 148, 350);
      const gap = clamp(width * 0.045, 6, 14);
      this.radius = 1.88 * (width + gap) / Math.sin(2 * step);
      this.style.setProperty('--width', width + 'px');
      this.style.setProperty('--gap', gap + 'px');
      this.paint();
    }
    tick(time) {
      const frames = Math.min(2, (time - (this.lastTime || time)) / 16.667);
      this.lastTime = time;
      if (!this.drag && !reduced.matches && !document.querySelector('.jogg-preview[open]') && !this.querySelector('button:focus-visible')) {
        this.angle += (0.0012 + this.velocity) * frames;
        this.velocity *= 0.93 ** frames;
      }
      this.paint();
      this.frame = requestAnimationFrame(next => this.tick(next));
    }
    paint() {
      this.columns.forEach((item, index) => {
        const angle = Math.atan2(Math.sin(index * step - this.angle), Math.cos(index * step - this.angle));
        const opacity = 1 - clamp((Math.abs(angle) / step - 1.96) / 0.86, 0, 1);
        const {column} = item;
        column.style.visibility = opacity ? 'visible' : 'hidden';
        if (!opacity) return;
        const target = index ? this.columns[index - 1].tilt : this.tiltTarget;
        item.tilt += (target - item.tilt) * (0.13 - index * 0.0055);
        const x = this.radius * Math.sin(angle), z = this.radius * (1 - Math.cos(angle));
        column.style.transform = 'translate(-50%, -50%) translate3d(' + x + 'px,0,' + z + 'px) rotateY(' + -angle + 'rad) rotateX(' + item.tilt + 'deg)';
        column.style.opacity = opacity;
        column.style.zIndex = Math.round(z);
      });
    }
  }
  customElements.define('jogg-card-wall', JoggWall);

  document.addEventListener('click', event => {
    if (!event.detail || event.target.closest('button,a,input,textarea,select,dialog,[role="button"],jogg-card-wall,[contenteditable="true"]')) return;
    const artwork = document.querySelectorAll('#radio-cursor img:not(.group-keyring)');
    if (!artwork.length) return;
    const burst = document.createElement('span');
    burst.className = 'portfolio-click-ip';
    burst.setAttribute('aria-hidden', 'true');
    const pick = () => artwork[Math.floor(Math.random() * artwork.length)].cloneNode();
    const portrait = pick();
    portrait.removeAttribute('hidden'); portrait.loading = 'eager'; portrait.alt = '';
    burst.append(portrait, '求职UX/UI设计师');
    document.body.append(burst);
    const half = burst.offsetWidth / 2;
    burst.style.left = clamp(event.clientX, half + 5, innerWidth - half - 5) + 'px';
    burst.style.top = clamp(event.clientY, 48, innerHeight - 24) + 'px';
    for (let i = 0; i < 3 && !reduced.matches; i++) {
      const charm = pick();
      charm.hidden = false; charm.loading = 'eager'; charm.alt = '';
      charm.className = 'ip-spark';
      charm.style.setProperty('--dx', ((i - 1) * 53 + Math.random() * 18 - 9) + 'px');
      charm.style.setProperty('--dy', (event.clientY < 110 ? 1 : -1) * (45 + Math.random() * 50) + 'px');
      burst.append(charm);
    }
    burst.animate([{opacity: 1, transform: 'translate(-50%,-50%)'}, {opacity: 1, offset: 0.5},
      {opacity: 0, transform: reduced.matches ? 'translate(-50%,-50%)' : 'translate(-50%, ' + (event.clientY < 110 ? '14px' : '-55px') + ')'}],
      {duration: 1450, easing: 'ease-out', fill: 'both'}).onfinish = () => burst.remove();
  });
})();
