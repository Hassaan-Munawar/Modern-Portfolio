/* ==========================================================================
   CREATIVE LAB & INTERACTIVE EXPERIMENTS (OPTIMIZED)
   Runs ONLY when visible in viewport via IntersectionObserver
   ========================================================================== */

class CreativeLab {
  constructor() {
    this.canvas = document.getElementById('lab-canvas');
    this.section = document.getElementById('lab');
    if (!this.canvas || !this.section) return;

    this.ctx = this.canvas.getContext('2d', { alpha: true });
    this.currentExp = 'gravity'; // 'gravity', 'audio', 'generative'
    this.width = 0;
    this.height = 0;
    this.animId = null;
    this.isVisible = false;
    this.cachedRect = null;

    // Controls
    this.sliderA = document.getElementById('lab-slider-a');
    this.sliderB = document.getElementById('lab-slider-b');
    this.sliderALabel = document.getElementById('lab-label-a');
    this.sliderBLabel = document.getElementById('lab-label-b');
    this.instructionEl = document.getElementById('lab-instructions');

    // Gravity Well state - reduced from 280 to 70 for 4x performance
    this.gravityParticles = [];
    this.wells = [];
    this.isMouseDown = false;

    // Audio Visualizer state
    this.synthOsc = null;
    this.synthGain = null;
    this.audioWavePhase = 0;

    // Generative state
    this.generativeTime = 0;

    this.init();
  }

  init() {
    this.resize();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.resize(), 150);
    }, { passive: true });

    // Tab buttons
    const tabs = document.querySelectorAll('.lab-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.switchExperiment(tab.dataset.exp);
        SoundFX.playClick();
      });
    });

    // Mouse interactions on canvas with cached rect
    this.canvas.addEventListener('mousedown', (e) => {
      this.isMouseDown = true;
      this.cachedRect = this.canvas.getBoundingClientRect();
      this.handlePointerDown(e.clientX - this.cachedRect.left, e.clientY - this.cachedRect.top);
    });

    this.canvas.addEventListener('mousemove', (e) => {
      if (!this.isMouseDown && this.currentExp !== 'audio') return;
      if (!this.cachedRect) this.cachedRect = this.canvas.getBoundingClientRect();
      this.handlePointerMove(e.clientX - this.cachedRect.left, e.clientY - this.cachedRect.top);
    }, { passive: true });

    window.addEventListener('mouseup', () => {
      this.isMouseDown = false;
      this.cachedRect = null;
      this.handlePointerUp();
    });

    this.switchExperiment('gravity');

    // ONLY animate when the lab section is actually visible!
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        this.isVisible = entry.isIntersecting;
        if (this.isVisible) {
          if (!this.animId) this.loop();
        } else {
          if (this.animId) {
            cancelAnimationFrame(this.animId);
            this.animId = null;
          }
          this.stopAudioSynth();
        }
      });
    }, { threshold: 0.05 });

    observer.observe(this.section);
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height || 380;
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    if (this.currentExp === 'gravity') {
      this.initGravityParticles();
    }
  }

  switchExperiment(expName) {
    this.currentExp = expName;
    this.stopAudioSynth();

    if (expName === 'gravity') {
      this.sliderALabel.textContent = 'Particle Speed';
      this.sliderBLabel.textContent = 'Gravity Strength';
      this.instructionEl.textContent = 'Click and drag to spawn dynamic gravity wells that pull particles into orbit';
      this.initGravityParticles();
    } else if (expName === 'audio') {
      this.sliderALabel.textContent = 'Harmonics';
      this.sliderBLabel.textContent = 'Resonance';
      this.instructionEl.textContent = 'Click and move mouse across canvas to play & synthesize live audio waves';
    } else if (expName === 'generative') {
      this.sliderALabel.textContent = 'Symmetry Complexity';
      this.sliderBLabel.textContent = 'Morph Speed';
      this.instructionEl.textContent = 'Watch mathematical generative sacred geometry morph in real-time';
    }
  }

  initGravityParticles() {
    this.gravityParticles = [];
    this.wells = [];
    const count = this.width < 768 ? 40 : 70;
    const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#38bdf8', '#a78bfa'];

    for (let i = 0; i < count; i++) {
      this.gravityParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        color: colors[i % colors.length],
        size: Math.random() * 2 + 1.2
      });
    }
  }

  handlePointerDown(x, y) {
    if (this.currentExp === 'gravity') {
      this.wells.push({ x, y, strength: (this.sliderB.value / 50) * 1.5 });
    } else if (this.currentExp === 'audio') {
      this.startAudioSynth(x, y);
    }
  }

  handlePointerMove(x, y) {
    if (this.currentExp === 'gravity' && this.isMouseDown && this.wells.length > 0) {
      this.wells[this.wells.length - 1].x = x;
      this.wells[this.wells.length - 1].y = y;
    } else if (this.currentExp === 'audio' && this.synthOsc && SoundFX.ctx) {
      const freq = 120 + (x / this.width) * 800;
      this.synthOsc.frequency.setValueAtTime(freq, SoundFX.ctx.currentTime);
    }
  }

  handlePointerUp() {
    if (this.currentExp === 'gravity') {
      this.wells = [];
    } else if (this.currentExp === 'audio') {
      this.stopAudioSynth();
    }
  }

  startAudioSynth(x, y) {
    if (!SoundFX.ctx) SoundFX.initAudioContext();
    if (!SoundFX.ctx) return;

    try {
      this.synthOsc = SoundFX.ctx.createOscillator();
      this.synthGain = SoundFX.ctx.createGain();

      this.synthOsc.type = 'sawtooth';
      const freq = 120 + (x / this.width) * 800;
      this.synthOsc.frequency.setValueAtTime(freq, SoundFX.ctx.currentTime);

      this.synthGain.gain.setValueAtTime(0.22, SoundFX.ctx.currentTime);

      this.synthOsc.connect(this.synthGain);
      this.synthGain.connect(SoundFX.masterGain || SoundFX.ctx.destination);

      this.synthOsc.start();
    } catch (e) {}
  }

  stopAudioSynth() {
    if (this.synthOsc) {
      try {
        this.synthOsc.stop();
        this.synthOsc.disconnect();
      } catch (e) {}
      this.synthOsc = null;
    }
  }

  loop() {
    if (!this.isVisible || document.hidden) {
      this.animId = null;
      return;
    }

    this.ctx.fillStyle = 'rgba(3, 4, 7, 0.28)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    if (this.currentExp === 'gravity') {
      this.renderGravity();
    } else if (this.currentExp === 'audio') {
      this.renderAudioWave();
    } else if (this.currentExp === 'generative') {
      this.renderGenerative();
    }

    this.animId = requestAnimationFrame(() => this.loop());
  }

  renderGravity() {
    const speedMult = (this.sliderA.value / 50) || 1;
    const gravityFactor = (this.sliderB.value / 50) || 1;
    const cx = this.width / 2;
    const cy = this.height / 2;
    const hasWells = this.wells.length > 0;
    const len = this.gravityParticles.length;

    for (let i = 0; i < len; i++) {
      const p = this.gravityParticles[i];

      if (hasWells) {
        for (let w of this.wells) {
          const dx = w.x - p.x;
          const dy = w.y - p.y;
          const distSq = dx * dx + dy * dy + 400;
          const force = (1200 / distSq) * w.strength;
          p.vx += (dx / Math.sqrt(distSq)) * force;
          p.vy += (dy / Math.sqrt(distSq)) * force;
        }
      } else {
        const dx = cx - p.x;
        const dy = cy - p.y;
        const distSq = dx * dx + dy * dy + 1600;
        const force = (320 / distSq) * gravityFactor;
        const dist = Math.sqrt(distSq);
        p.vx += (dx / dist) * force - (dy / dist) * 0.35;
        p.vy += (dy / dist) * force + (dx / dist) * 0.35;
      }

      p.x += p.vx * speedMult;
      p.y += p.vy * speedMult;
      p.vx *= 0.985;
      p.vy *= 0.985;

      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
    }

    if (hasWells) {
      this.ctx.strokeStyle = '#06b6d4';
      this.ctx.lineWidth = 2;
      for (let w of this.wells) {
        this.ctx.beginPath();
        this.ctx.arc(w.x, w.y, 22, 0, Math.PI * 2);
        this.ctx.stroke();
      }
    }
  }

  renderAudioWave() {
    this.audioWavePhase += 0.05;
    const harmonics = parseInt(this.sliderA.value, 10) / 25 || 2;
    const resonance = parseInt(this.sliderB.value, 10) / 50 || 1;

    this.ctx.lineWidth = 2.5;
    this.ctx.strokeStyle = '#8b5cf6';
    this.ctx.beginPath();

    const midY = this.height / 2;
    for (let x = 0; x < this.width; x += 6) {
      const normX = x / this.width;
      const wave1 = Math.sin(normX * 12 + this.audioWavePhase) * 45 * resonance;
      const wave2 = Math.cos(normX * 24 * harmonics - this.audioWavePhase * 1.5) * 20;
      const y = midY + wave1 + wave2;

      if (x === 0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();

    this.ctx.strokeStyle = '#06b6d4';
    this.ctx.lineWidth = 1.5;
    this.ctx.beginPath();
    for (let x = 0; x < this.width; x += 6) {
      const normX = x / this.width;
      const wave = Math.sin(normX * 18 - this.audioWavePhase * 2) * 30 * resonance;
      const y = midY - wave;
      if (x === 0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();
  }

  renderGenerative() {
    const morphSpeed = (this.sliderB.value / 5000) || 0.005;
    this.generativeTime += morphSpeed;
    const symmetry = Math.floor((this.sliderA.value / 100) * 8) + 4;

    const cx = this.width / 2;
    const cy = this.height / 2;
    const radius = Math.min(cx, cy) * 0.75;

    this.ctx.save();
    this.ctx.translate(cx, cy);

    for (let i = 0; i < symmetry; i++) {
      this.ctx.rotate((Math.PI * 2) / symmetry);
      this.ctx.strokeStyle = `hsl(${(this.generativeTime * 50 + i * 30) % 360}, 85%, 65%)`;
      this.ctx.lineWidth = 1.5;

      this.ctx.beginPath();
      for (let t = 0; t < Math.PI * 2; t += 0.1) {
        const r = radius * Math.sin(t * 3 + this.generativeTime) * Math.cos(t * 2 - this.generativeTime);
        const x = r * Math.cos(t);
        const y = r * Math.sin(t);
        if (t === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      }
      this.ctx.stroke();
    }

    this.ctx.restore();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CreativeLab();
});
