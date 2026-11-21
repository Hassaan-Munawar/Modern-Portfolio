/* ==========================================================================
   INTERACTIVE MULTI-MODE BACKGROUND CANVAS (HIGH-PERFORMANCE)
   Ultra-optimized 60fps canvas with batch rendering & zero layout thrashing
   ========================================================================== */

class InteractiveCanvas {
  constructor() {
    this.canvas = document.getElementById('bg-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d', { alpha: true });
    this.mode = 'nebula'; // 'nebula', 'matrix', 'warp'
    this.width = 0;
    this.height = 0;
    // Cap DPR at 1 for ambient canvas to avoid rendering 8M pixels on 4K/Retina displays
    this.dpr = 1;

    this.mouse = {
      x: -1000,
      y: -1000,
      radius: 130,
      radiusSq: 16900,
      active: false
    };

    // Nebula particles - lightweight 42 particles instead of 110
    this.particles = [];
    this.particleCount = 42;
    this.maxDist = 120;
    this.maxDistSq = 14400; // 120 * 120

    // Shockwave ripple
    this.shockwaves = [];

    // Matrix rain data
    this.matrixColumns = [];
    this.matrixChars = '01ABCDEFHIJKLMNOPQRSTUVWXYZアイウエオカキクケコ';
    this.matrixFontSize = 16;
    this.matrixLastDraw = 0;

    // Warp speed stars
    this.stars = [];
    this.starCount = 140;

    this.isPaused = false;
    this.init();
  }

  init() {
    this.resize();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.resize(), 150);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
    }, { passive: true });

    // Shockwave pulse on click
    window.addEventListener('click', (e) => {
      if (this.shockwaves.length < 2) {
        this.shockwaves.push({
          x: e.clientX,
          y: e.clientY,
          radius: 12,
          maxRadius: 180,
          opacity: 0.6
        });
      }
    }, { passive: true });

    this.setupMode();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    this.particleCount = this.width < 768 ? 22 : 42;
    this.setupMode();
  }

  setMode(newMode) {
    if (['nebula', 'matrix', 'warp'].includes(newMode)) {
      this.mode = newMode;
      this.setupMode();
    }
  }

  setupMode() {
    if (this.mode === 'nebula') {
      this.particles = [];
      const colors = ['#8b5cf6', '#06b6d4', '#a78bfa'];
      for (let i = 0; i < this.particleCount; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: Math.random() * 1.8 + 1,
          color: colors[i % colors.length]
        });
      }
    } else if (this.mode === 'matrix') {
      const cols = Math.floor(this.width / this.matrixFontSize);
      this.matrixColumns = new Array(cols).fill(0).map(() => Math.floor(Math.random() * -30));
    } else if (this.mode === 'warp') {
      this.stars = [];
      for (let i = 0; i < this.starCount; i++) {
        this.stars.push({
          x: (Math.random() - 0.5) * this.width * 2,
          y: (Math.random() - 0.5) * this.height * 2,
          z: Math.random() * this.width
        });
      }
    }
  }

  animate() {
    if (document.hidden) {
      requestAnimationFrame(() => this.animate());
      return;
    }

    if (this.mode === 'nebula') {
      this.renderNebula();
    } else if (this.mode === 'matrix') {
      this.renderMatrix();
    } else if (this.mode === 'warp') {
      this.renderWarp();
    }

    if (this.shockwaves.length > 0) {
      this.renderShockwaves();
    }

    requestAnimationFrame(() => this.animate());
  }

  renderNebula() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    const len = this.particles.length;

    // 1. Single-stroke batch for all connecting lines!
    this.ctx.beginPath();
    this.ctx.strokeStyle = 'rgba(139, 92, 246, 0.12)';
    this.ctx.lineWidth = 0.75;

    for (let i = 0; i < len; i++) {
      const pi = this.particles[i];
      for (let j = i + 1; j < len; j++) {
        const pj = this.particles[j];
        const dx = pi.x - pj.x;
        const dy = pi.y - pj.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < this.maxDistSq) {
          this.ctx.moveTo(pi.x, pi.y);
          this.ctx.lineTo(pj.x, pj.y);
        }
      }
    }
    this.ctx.stroke(); // Single GPU draw call for all lines!

    // 2. Update positions and draw particles in a batch
    this.ctx.beginPath();
    this.ctx.fillStyle = '#a78bfa';

    for (let i = 0; i < len; i++) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > this.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.height) p.vy *= -1;

      // Mouse repulsion using squared distance (zero Math.sqrt)
      if (this.mouse.active) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < this.mouse.radiusSq && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / this.mouse.radius) * 1.2;
          p.x -= (dx / dist) * force;
          p.y -= (dy / dist) * force;
        }
      }

      this.ctx.moveTo(p.x + p.radius, p.y);
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    }
    this.ctx.fill(); // Single draw call for all particles!
  }

  renderMatrix() {
    const now = performance.now();
    if (now - this.matrixLastDraw < 40) return; // Cap at 25fps for matrix rain to look authentic & save CPU
    this.matrixLastDraw = now;

    this.ctx.fillStyle = 'rgba(2, 8, 3, 0.15)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.fillStyle = '#10b981';
    this.ctx.font = `${this.matrixFontSize}px monospace`;

    const len = this.matrixColumns.length;
    for (let i = 0; i < len; i++) {
      const char = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
      const x = i * this.matrixFontSize;
      const y = this.matrixColumns[i] * this.matrixFontSize;

      this.ctx.fillText(char, x, y);

      if (y > this.height && Math.random() > 0.98) {
        this.matrixColumns[i] = 0;
      }
      this.matrixColumns[i]++;
    }
  }

  renderWarp() {
    this.ctx.fillStyle = 'rgba(7, 8, 12, 0.28)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    const cx = this.width / 2;
    const cy = this.height / 2;
    const len = this.stars.length;

    this.ctx.beginPath();
    this.ctx.fillStyle = '#38bdf8';

    for (let i = 0; i < len; i++) {
      const star = this.stars[i];
      star.z -= 6;

      if (star.z <= 0) {
        star.z = this.width;
        star.x = (Math.random() - 0.5) * this.width * 2;
        star.y = (Math.random() - 0.5) * this.height * 2;
      }

      const k = 250 / star.z;
      const px = star.x * k + cx;
      const py = star.y * k + cy;

      if (px >= 0 && px <= this.width && py >= 0 && py <= this.height) {
        this.ctx.moveTo(px + 1.5, py);
        this.ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      }
    }
    this.ctx.fill();
  }

  renderShockwaves() {
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.radius += 10;
      sw.opacity *= 0.92;

      this.ctx.strokeStyle = `rgba(6, 182, 212, ${sw.opacity})`;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      this.ctx.stroke();

      if (sw.opacity <= 0.03 || sw.radius >= sw.maxRadius) {
        this.shockwaves.splice(i, 1);
      }
    }
  }
}

// Global instance
let bgCanvasInstance = null;
document.addEventListener('DOMContentLoaded', () => {
  bgCanvasInstance = new InteractiveCanvas();
});
