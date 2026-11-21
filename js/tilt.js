/* ==========================================================================
   3D PERSPECTIVE TILT & SPOTLIGHT GLOW (ZERO-LAYOUT-THRASHING)
   Smooth 60fps card tilt with cached geometry and RAF throttling
   ========================================================================== */

class CardTilt {
  constructor() {
    this.activeCard = null;
    this.cachedRect = null;
    this.rafPending = false;
    this.mouseX = 0;
    this.mouseY = 0;
    this.init();
  }

  init() {
    if (window.matchMedia('(hover: none) or (pointer: coarse)').matches) {
      return;
    }

    document.addEventListener('mouseover', (e) => {
      const card = e.target.closest('.project-card');
      if (card && card !== this.activeCard) {
        this.activeCard = card;
        // Cache rect ONCE on enter to eliminate layout thrashing
        this.cachedRect = card.getBoundingClientRect();
      }
    }, { passive: true });

    document.addEventListener('mousemove', (e) => {
      if (!this.activeCard || !this.cachedRect) return;

      this.mouseX = e.clientX;
      this.mouseY = e.clientY;

      if (!this.rafPending) {
        this.rafPending = true;
        requestAnimationFrame(() => this.updateTilt());
      }
    }, { passive: true });

    document.addEventListener('mouseout', (e) => {
      if (!this.activeCard) return;
      const related = e.relatedTarget;
      if (!related || !this.activeCard.contains(related)) {
        this.activeCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        this.activeCard = null;
        this.cachedRect = null;
      }
    }, { passive: true });
  }

  updateTilt() {
    this.rafPending = false;
    if (!this.activeCard || !this.cachedRect) return;

    const rect = this.cachedRect;
    const x = this.mouseX - rect.left;
    const y = this.mouseY - rect.top;

    // Constrain check
    if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
      this.activeCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      this.activeCard = null;
      this.cachedRect = null;
      return;
    }

    this.activeCard.style.setProperty('--spotlight-x', `${x}px`);
    this.activeCard.style.setProperty('--spotlight-y', `${y}px`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    this.activeCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CardTilt();
});
