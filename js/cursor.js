/* ==========================================================================
   FLUID MAGNETIC CUSTOM CURSOR
   Awwwards-grade cursor with smooth lerping, magnetic attraction & states
   ========================================================================== */

class CustomCursor {
  constructor() {
    this.dot = document.getElementById('custom-cursor-dot');
    this.ring = document.getElementById('custom-cursor-ring');

    if (!this.dot || !this.ring) return;

    // Check if hover is supported (skip on touch devices)
    if (window.matchMedia('(hover: none) or (pointer: coarse)').matches) {
      return;
    }

    this.mouse = { x: -100, y: -100 };
    this.ringPos = { x: -100, y: -100 };
    this.targetPos = { x: -100, y: -100 };
    this.magneticElement = null;

    this.init();
  }

  init() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      // Update dot immediately centered on cursor
      this.dot.style.transform = `translate(${this.mouse.x}px, ${this.mouse.y}px) translate(-50%, -50%)`;

      // If over a magnetic element, pull target
      if (this.magneticElement) {
        const rect = this.magneticElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        this.targetPos.x = centerX + (this.mouse.x - centerX) * 0.25;
        this.targetPos.y = centerY + (this.mouse.y - centerY) * 0.25;
      } else {
        this.targetPos.x = this.mouse.x;
        this.targetPos.y = this.mouse.y;
      }
    });

    window.addEventListener('mousedown', () => {
      document.body.classList.add('cursor-active');
      SoundFX.playClick();
    });

    window.addEventListener('mouseup', () => {
      document.body.classList.remove('cursor-active');
    });

    // Delegate hover listeners for interactive elements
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
      }
    });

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
      }
    });

    // Start RAF render loop
    this.render();
  }

  render() {
    // Lerp smoothing (ease factor 0.16)
    this.ringPos.x += (this.targetPos.x - this.ringPos.x) * 0.16;
    this.ringPos.y += (this.targetPos.y - this.ringPos.y) * 0.16;

    if (this.ring) {
      this.ring.style.transform = `translate(${this.ringPos.x}px, ${this.ringPos.y}px) translate(-50%, -50%)`;
    }

    requestAnimationFrame(() => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CustomCursor();
});
