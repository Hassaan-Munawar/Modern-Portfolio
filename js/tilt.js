/* ==========================================================================
   3D PERSPECTIVE TILT & SPOTLIGHT GLOW
   Card tilt physics with dynamic mouse spotlight
   ========================================================================== */

class CardTilt {
  constructor() {
    this.init();
  }

  init() {
    // Only enable on desktop/non-touch
    if (window.matchMedia('(hover: none) or (pointer: coarse)').matches) {
      return;
    }

    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.project-card, .bento-card, .timeline-card');
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update spotlight position
      card.style.setProperty('--spotlight-x', `${x}px`);
      card.style.setProperty('--spotlight-y', `${y}px`);

      // Compute tilt
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    document.addEventListener('mouseout', (e) => {
      const card = e.target.closest('.project-card, .bento-card, .timeline-card');
      if (!card) return;

      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CardTilt();
});
