/* ==========================================================================
   FLUID MAGNETIC CUSTOM CURSOR (HIGH-EFFICIENCY)
   Hardware-accelerated with sleep state when idle & cached magnetic bounds
   ========================================================================== */

class CustomCursor {
  constructor() {
    this.dot = document.getElementById('custom-cursor-dot');
    this.ring = document.getElementById('custom-cursor-ring');

    if (!this.dot || !this.ring) return;

    if (window.matchMedia('(hover: none) or (pointer: coarse)').matches) {
      return;
    }

    this.mouse = { x: -100, y: -100 };
    this.ringPos = { x: -100, y: -100 };
    this.targetPos = { x: -100, y: -100 };
    this.magneticElement = null;
    this.magneticRect = null;
    this.isRendering = false;

    this.init();
  }

  init() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      // Update dot directly with translate3d (GPU composite)
      this.dot.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0) translate(-50%, -50%)`;

      if (this.magneticElement && this.magneticRect) {
        const centerX = this.magneticRect.left + this.magneticRect.width / 2;
        const centerY = this.magneticRect.top + this.magneticRect.height / 2;
        this.targetPos.x = centerX + (this.mouse.x - centerX) * 0.2;
        this.targetPos.y = centerY + (this.mouse.y - centerY) * 0.2;
      } else {
        this.targetPos.x = this.mouse.x;
        this.targetPos.y = this.mouse.y;
      }

      // Wake up render loop if asleep
      if (!this.isRendering) {
        this.isRendering = true;
        requestAnimationFrame(() => this.render());
      }
    }, { passive: true });

    window.addEventListener('mousedown', () => {
      document.body.classList.add('cursor-active');
      SoundFX.playClick();
    }, { passive: true });

    window.addEventListener('mouseup', () => {
      document.body.classList.remove('cursor-active');
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, input, textarea, .filter-btn, .cmd-item, .dock-item, .stack-tag, .synergy-chip');
      const projectCard = e.target.closest('.project-card');
      const magnetic = e.target.closest('[data-magnetic], .btn-icon, .nav-logo-symbol');

      if (interactive || projectCard) {
        document.body.classList.add('cursor-hover');
      }

      if (projectCard) {
        document.body.classList.add('cursor-view');
      }

      if (magnetic) {
        this.magneticElement = magnetic;
        this.magneticRect = magnetic.getBoundingClientRect(); // Cache ONCE on enter
      }
    }, { passive: true });

    document.addEventListener('mouseout', (e) => {
      const interactive = e.target.closest('a, button, input, textarea, .filter-btn, .cmd-item, .dock-item, .stack-tag, .synergy-chip');
      const projectCard = e.target.closest('.project-card');
      const magnetic = e.target.closest('[data-magnetic], .btn-icon, .nav-logo-symbol');

      if (interactive || projectCard) {
        document.body.classList.remove('cursor-hover');
      }

      if (projectCard) {
        document.body.classList.remove('cursor-view');
      }

      if (magnetic) {
        this.magneticElement = null;
        this.magneticRect = null;
      }
    }, { passive: true });

    this.isRendering = true;
    this.render();
  }

  render() {
    const dx = this.targetPos.x - this.ringPos.x;
    const dy = this.targetPos.y - this.ringPos.y;

    // Sleep when position has settled
    if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
      this.ringPos.x = this.targetPos.x;
      this.ringPos.y = this.targetPos.y;
      if (this.ring) {
        this.ring.style.transform = `translate3d(${this.ringPos.x}px, ${this.ringPos.y}px, 0) translate(-50%, -50%)`;
      }
      this.isRendering = false;
      return;
    }

    this.ringPos.x += dx * 0.22;
    this.ringPos.y += dy * 0.22;

    if (this.ring) {
      this.ring.style.transform = `translate3d(${this.ringPos.x}px, ${this.ringPos.y}px, 0) translate(-50%, -50%)`;
    }

    requestAnimationFrame(() => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CustomCursor();
});
