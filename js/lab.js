/* ==========================================================================
   CREATIVE LAB & INTERACTIVE EXPERIMENTS
   Real-time canvas playgrounds: Gravity Well, Audio Waveform, Generative Geometry
   ========================================================================== */

class CreativeLab {
  constructor() {
    this.canvas = document.getElementById('lab-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.currentExp = 'gravity'; // 'gravity', 'audio', 'generative'
    this.width = 0;
    this.height = 0;
    this.animId = null;

    // Controls
    this.sliderA = document.getElementById('lab-slider-a');
    this.sliderB = document.getElementById('lab-slider-b');
    this.sliderALabel = document.getElementById('lab-label-a');
    this.sliderBLabel = document.getElementById('lab-label-b');
    this.instructionEl = document.getElementById('lab-instructions');

    // Gravity Well state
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
    window.addEventListener('resize', () => this.resize());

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

    // Mouse interactions on canvas
    this.canvas.addEventListener('mousedown', (e) => {
      this.isMouseDown = true;
      const rect = this.canvas.getBoundingClientRect();
      this.handlePointerDown(e.clientX - rect.left, e.clientY - rect.top);
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.handlePointerMove(e.clientX - rect.left, e.clientY - rect.top);
    });

    window.addEventListener('mouseup', () => {
      this.isMouseDown = false;
      this.handlePointerUp();
    });

    // Slider inputs
    if (this.sliderA) {
      this.sliderA.addEventListener('input', () => this.onParamChange());
    }
    if (this.sliderB) {
      this.sliderB.addEventListener('input', () => this.onParamChange());
    }

    this.switchExperiment('gravity');
    this.loop();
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

  // 1. Gravity Well Experiment
  initGravityParticles() {
    this.gravityParticles = [];
    this.wells = [];
    const count = 280;
    const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#38bdf8', '#a78bfa'];

    for (let i = 0; i < count; i++) {
      this.gravityParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 2.5 + 1.2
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

  onParamChange() {
    // Sliders update
  }

  loop() {
    this.ctx.fillStyle = 'rgba(3, 4, 7, 0.22)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    if (this.currentExp === 'gravity') {
      this.renderGravity();
    } else if (this.currentExp === 'audio') {
      this.renderAudioWave();
    } else if (this.currentExp === 'generative') {
      this.renderGenerative();
    }

    requestAnimationFrame(() => this.loop());
  }

  renderGravity() {
    const speedMult = (this.sliderA.value / 50) || 1;
    const gravityFactor = (this.sliderB.value / 50) || 1;

    for (let i = 0; i < this.gravityParticles.length; i++) {
      const p = this.gravityParticles[i];

      // If user has placed active wells
      if (this.wells.length > 0) {
        for (let w of this.wells) {
          const dx = w.x - p.x;
          const dy = w.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy) + 20;
          const force = (1200 / (dist * dist)) * w.strength;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      } else {
        // Ambient galactic swirl attractor around canvas center
        const cx = this.width / 2;
        const cy = this.height / 2;
        const dx = cx - p.x;
        const dy = cy - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) + 40;
        const force = (320 / (dist * dist)) * gravityFactor;
        p.vx += (dx / dist) * force - (dy / dist) * 0.35;
        p.vy += (dy / dist) * force + (dx / dist) * 0.35;
      }

      p.x += p.vx * speedMult;
      p.y += p.vy * speedMult;

      // Friction
      p.vx *= 0.985;
      p.vy *= 0.985;

      // Wrap around bounds
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    }

    // Draw active well pulse
    for (let w of this.wells) {
      this.ctx.strokeStyle = '#06b6d4';
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(w.x, w.y, 25, 0, Math.PI * 2);
      this.ctx.stroke();
    }
  }

  renderAudioWave() {
    this.audioWavePhase += 0.05;
    const harmonics = parseInt(this.sliderA.value, 10) / 25 || 2;
    const resonance = parseInt(this.sliderB.value, 10) / 50 || 1;

    this.ctx.lineWidth = 3;
    this.ctx.strokeStyle = '#8b5cf6';
    this.ctx.beginPath();

    const midY = this.height / 2;
    for (let x = 0; x < this.width; x += 4) {
      const normX = x / this.width;
      const wave1 = Math.sin(normX * 12 + this.audioWavePhase) * 45 * resonance;
      const wave2 = Math.cos(normX * 24 * harmonics - this.audioWavePhase * 1.5) * 20;
      const y = midY + wave1 + wave2;

      if (x === 0) {
        this.ctx.moveTo(x, y);
      } else {
        this.ctx.lineTo(x, y);
      }
    }
    this.ctx.stroke();

    // Mirror harmonic glow line
    this.ctx.strokeStyle = '#06b6d4';
    this.ctx.lineWidth = 1.5;
    this.ctx.beginPath();
    for (let x = 0; x < this.width; x += 4) {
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
    const symmetry = Math.floor((this.sliderA.value / 100) * 12) + 4;

    const cx = this.width / 2;
    const cy = this.height / 2;
    const radius = Math.min(cx, cy) * 0.75;

    this.ctx.save();
    this.ctx.translate(cx, cy);

    for (let i = 0; i < symmetry; i++) {
      this.ctx.rotate((Math.PI * 2) / symmetry);
      this.ctx.strokeStyle = `hsl(${(this.generativeTime * 50 + i * 25) % 360}, 85%, 65%)`;
      this.ctx.lineWidth = 1.5;

      this.ctx.beginPath();
      for (let t = 0; t < Math.PI * 2; t += 0.05) {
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
