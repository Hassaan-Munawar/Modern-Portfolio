/* ==========================================================================
   INTERACTIVE MULTI-MODE BACKGROUND CANVAS
   High-performance HTML5 Canvas: Nebula Constellation, Matrix Rain, Warp Speed
   ========================================================================== */

class InteractiveCanvas {
  constructor() {
    this.canvas = document.getElementById('bg-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.mode = 'nebula'; // 'nebula', 'matrix', 'warp'
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.mouse = {
      x: -1000,
      y: -1000,
      radius: 160,
      active: false
    };

    // Nebula particles
    this.particles = [];
    this.particleCount = 110;

    // Shockwave ripple
    this.shockwaves = [];

    // Matrix rain data
    this.matrixColumns = [];
    this.matrixChars = '01ABCDEFHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテト';
    this.matrixFontSize = 14;

    // Warp speed stars
    this.stars = [];
    this.starCount = 350;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
    });

    // Shockwave pulse on click
    window.addEventListener('click', (e) => {
      this.shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: 220,
        opacity: 0.8
      });
    });

    this.setupMode();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);

    if (this.width < 768) {
      this.particleCount = 55;
    } else {
      this.particleCount = 110;
    }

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
      const colors = ['#8b5cf6', '#06b6d4', '#3b82f6', '#a78bfa'];
      for (let i = 0; i < this.particleCount; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          radius: Math.random() * 2.2 + 0.8,
          baseRadius: Math.random() * 2.2 + 0.8,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.6 + 0.3
        });
      }
    } else if (this.mode === 'matrix') {
      const cols = Math.floor(this.width / this.matrixFontSize);
      this.matrixColumns = [];
      for (let i = 0; i < cols; i++) {
        this.matrixColumns[i] = Math.floor(Math.random() * -50);
      }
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

    // Render shockwaves
    this.renderShockwaves();

    requestAnimationFrame(() => this.animate());
  }

  renderNebula() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    const maxDist = 140;

    // Connect lines between nearby particles
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.22;
          this.ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }

    // Update and draw particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;

      // Bounce at screen boundaries
      if (p.x < 0 || p.x > this.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.height) p.vy *= -1;

      // Mouse interaction (gravity push/pull)
      if (this.mouse.active) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.mouse.radius) {
          const force = (1 - dist / this.mouse.radius) * 1.5;
          p.x -= (dx / dist) * force;
          p.y -= (dy / dist) * force;
          p.radius = p.baseRadius * 1.8;
        } else {
          p.radius += (p.baseRadius - p.radius) * 0.1;
        }
      }

      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.globalAlpha = 1;
  }

  renderMatrix() {
    this.ctx.fillStyle = 'rgba(2, 8, 3, 0.08)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.fillStyle = '#10b981';
    this.ctx.font = `${this.matrixFontSize}px monospace`;

    for (let i = 0; i < this.matrixColumns.length; i++) {
      const char = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
      const x = i * this.matrixFontSize;
      const y = this.matrixColumns[i] * this.matrixFontSize;

      if (Math.random() > 0.85) {
        this.ctx.fillStyle = '#a7f3d0';
      } else {
        this.ctx.fillStyle = '#10b981';
      }

      this.ctx.fillText(char, x, y);

      if (y > this.height && Math.random() > 0.975) {
        this.matrixColumns[i] = 0;
      }
      this.matrixColumns[i]++;
    }
  }

  renderWarp() {
    this.ctx.fillStyle = 'rgba(7, 8, 12, 0.25)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    const cx = this.width / 2;
    const cy = this.height / 2;

    for (let i = 0; i < this.stars.length; i++) {
      const star = this.stars[i];
      star.z -= 8;

      if (star.z <= 0) {
        star.z = this.width;
        star.x = (Math.random() - 0.5) * this.width * 2;
        star.y = (Math.random() - 0.5) * this.height * 2;
      }

      const k = 250 / star.z;
      const px = star.x * k + cx;
      const py = star.y * k + cy;

      if (px >= 0 && px <= this.width && py >= 0 && py <= this.height) {
        const size = (1 - star.z / this.width) * 3;
        this.ctx.fillStyle = '#38bdf8';
        this.ctx.beginPath();
        this.ctx.arc(px, py, size, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }
  }

  renderShockwaves() {
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.radius += 8;
      sw.opacity *= 0.93;

      this.ctx.strokeStyle = `rgba(6, 182, 212, ${sw.opacity})`;
      this.ctx.lineWidth = 2.5;
      this.ctx.beginPath();
      this.ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      this.ctx.stroke();

      if (sw.opacity <= 0.02 || sw.radius >= sw.maxRadius) {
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
