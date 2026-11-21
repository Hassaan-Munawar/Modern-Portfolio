# 🌌 Alex Vance — Awwwards-Tier Creative Technologist & Architect Portfolio

> A professional, modern portfolio engineered with pure HTML5, CSS3, and JavaScript — packed with rich animations, physical micro-interactions, interactive WebGL/Canvas playgrounds, a synthesized Web Audio FX engine, Spotlight command palette (`⌘K`), and an integrated cyber CLI terminal.

---

## ✨ Unique Features & Highlights

### 1. 🌌 Interactive Multi-Mode Background Canvas (`js/canvas.js`)
- **Nebula Constellation Mode**: Lightweight 42 dynamic luminous particles with single-stroke batch rendering, spatial mesh connections, gravitational repulsion, and click shockwave pulses.
- **Cyber Matrix Rain Mode**: Authentic phosphor falling code streams.
- **Warp Speed Starfield Mode**: Hyperspace 3D starfield simulation.
- Automatically throttled when tab is inactive to preserve 0% idle CPU.

### 2. 🎛️ Zero-Asset Web Audio API Synthesizer (`js/sound.js`)
- Zero external audio files or MP3 dependencies.
- Synthesizes tactile, futuristic micro-sounds directly in the browser:
  - Clean, intentional audio: silent hover for a peaceful browsing experience
  - Dual-frequency harmonic clicks on interactive triggers
  - Ascending/descending sweeps for toggles
  - Soft mechanical keyboard clacks in the terminal
  - Multi-tone chord arpeggio celebrations for contact submission & `sudo hire`
- Fully togglable via floating dock, navbar icon, or command palette (`⌘K`).

### 3. 🎯 Fluid Magnetic Custom Cursor (`js/cursor.js`)
- Lerp-smoothed follower ring with spring physics.
- Context-aware state morphing: expands into a glowing "VIEW" aura on project cards, snaps magnetically to buttons, and adapts on interactive chips.
- Seamless touch device auto-detection (gracefully disabled on mobile).

### 4. 💻 Draggable Retro-Modern Dev Terminal (`js/terminal.js`)
- Collapsible, draggable CLI window with authentic traffic lights (close, minimize, maximize).
- Full command suite:
  - `help` — Lists all available terminal commands
  - `bio` — Executive mission and background summary
  - `skills` — Formatted ASCII technical breakdown
  - `projects` — Lists flagship production systems with direct links
  - `contact` — Reach out channels
  - `matrix` / `particles` / `warp` — Switches background canvas mode on the fly
  - `theme [dark|cyber|matrix|light]` — Live portfolio colorway switching
  - `sound [on|off]` — Toggles synthesized sound FX
  - `cat resume.txt` — Formatted executive resume overview
  - `sudo hire` — **Secret celebration Easter egg** with custom sound chime & confetti burst!
  - `clear` — Wipes the terminal screen

### 5. 🔍 Spotlight Command Palette (`Ctrl+K` / `⌘K`) (`js/command-palette.js`)
- Instant fuzzy-search menu accessible from anywhere via keyboard shortcut or header badge.
- Jump straight to any section, toggle sound, switch themes, copy direct email, or launch confetti.
- Full keyboard navigation (`↑`, `↓`, `Enter`, `Esc`).

### 6. 🍱 Interactive Bento Grid ("About" Section)
- **Core Bio & Craft Manifesto**: Bold typography with glassmorphic depth.
- **Interactive Tech Stack Pills**: Hover-reactive 3D floating tags.
- **Analog/Digital Hybrid Timezone Radar**: Real-time Tokyo (UTC+9) time clock with spinning radar sweep.
- **Focus Mode Audio Equalizer**: Dynamic jumping frequency bars simulating current coding flow.
- **TypeScript Manifesto Card**: Syntax-highlighted engineering principles.

### 7. 🃏 3D Card Tilt with Cursor Spotlight Glow (`js/tilt.js`)
- Physics-based 3D perspective rotation calculating normalized cursor distance.
- Dynamic radial gradient spotlight (`--spotlight-x`, `--spotlight-y`) that follows the mouse cursor across card surfaces.

### 8. ⚡ Skill Synergy Simulator
- Interactive playground widget allowing visitors to select any combination of skills (e.g. *Three.js* + *Web Audio API*, *TypeScript* + *Rust*) to dynamically simulate what kind of mission-critical systems Alex crafts with them.

### 9. 🧪 Interactive Creative Lab Experiments (`js/lab.js`)
- **Experiment 1: Gravity Well Particle Sandbox** — Click and drag anywhere to spawn orbital gravity wells that pull particles into swirling accretion disks.
- **Experiment 2: Audio Waveform Synthesizer** — Real-time interactive harmonic oscilloscope with live frequency modulation.
- **Experiment 3: Generative Cyber Pattern** — Dynamic sacred geometry morphing algorithm with customizable symmetry and speed sliders.

### 10. 🎊 Native Canvas Confetti Engine (`js/confetti.js`)
- Self-contained 60fps celebration particle physics on form submit and terminal unlock. Zero third-party library dependencies.

### 11. 🧭 Floating macOS-Style Dock
- Ambient blurred bottom dock with animated icon tooltips, quick section navigation, and active scroll spy indicators.

---

## 📁 File Structure

```
d:\Portfolio\
├── index.html                  # Main semantic document
├── README.md                   # Documentation & setup guide
├── css/
│   ├── variables.css           # Colorways, design tokens, light/dark/cyber/matrix themes
│   ├── base.css                # Typography, reset, custom cursor, glass panels
│   ├── components.css          # Bento grid, tilt cards, modals, terminal, dock
│   ├── animations.css          # Keyframes, laser timeline, scroll reveals, toasts
│   └── responsive.css          # Fluid mobile/tablet layouts & print resume styles
└── js/
    ├── config.js               # Centralized data (name, stats, projects, skills, timeline)
    ├── sound.js                # Web Audio API procedural sound synthesizer
    ├── cursor.js               # Magnetic smooth custom cursor
    ├── canvas.js               # Multi-mode canvas (Nebula, Matrix rain, Warp speed)
    ├── tilt.js                 # 3D perspective card tilt & cursor spotlight
    ├── confetti.js             # High-performance native canvas confetti
    ├── terminal.js             # Interactive Cyber CLI terminal
    ├── command-palette.js      # Spotlight Ctrl+K / Cmd+K launcher
    ├── lab.js                  # Creative lab playgrounds (gravity well, oscilloscope, generative)
    └── main.js                 # App coordinator, text scrambler, scroll spy, project modals
```

---

## 🎨 Themes Included

The portfolio supports 4 distinct colorways toggled via the dock, navbar button, command palette (`⌘K`), or terminal (`theme <name>`):
1. **Obsidian Luxe (Default)**: Deep carbon `#07080c` with electric violet `#8b5cf6` and cyan `#06b6d4`.
2. **Cyberpunk Neon**: High-contrast dark magenta `#05040a` with hot cyan `#00f0ff` and neon pink `#d946ef`.
3. **Matrix Terminal**: Retro phosphor green `#020803` with emerald `#10b981`.
4. **Titanium Light**: Crisp editorial light mode `#f8fafc` with deep slate typography and purple glows.

---

## 🚀 How to Run & Customize

### Instant Run
Simply double-click `index.html` or open it in any modern browser (Chrome, Edge, Firefox, Safari, Arc, Brave). No `npm install`, build step, or bundler required!

### Easy Customization
All personal data, projects, skills, and work history live in **`js/config.js`**:
1. Open `js/config.js`.
2. Change `PORTFOLIO_CONFIG.profile` (name, email, tagline, location, stats).
3. Update `PORTFOLIO_CONFIG.projects` with your own projects, screenshots, metrics, and links.
4. Update `PORTFOLIO_CONFIG.timeline` with your career journey.

### Deployment
Ready to deploy instantly to:
- **GitHub Pages**: Push this repository and enable Pages in repository settings.
- **Vercel / Netlify / Cloudflare Pages**: Drag and drop the folder for instant zero-configuration deployment.
