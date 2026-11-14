/* ==========================================================================
   INTEGRATED CYBER DEV TERMINAL
   Interactive retro-futuristic CLI window with draggable header & commands
   ========================================================================== */

class CyberTerminal {
  constructor() {
    this.modal = document.getElementById('terminal-modal');
    this.body = document.getElementById('terminal-body');
    this.input = document.getElementById('terminal-input');
    this.header = document.querySelector('.terminal-header');
    this.closeBtn = document.querySelector('.traffic-close');
    this.minBtn = document.querySelector('.traffic-min');
    this.maxBtn = document.querySelector('.traffic-max');

    this.history = [];
    this.historyIndex = -1;
    this.isMaximized = false;
    this.isDragging = false;
    this.dragOffset = { x: 0, y: 0 };

    this.commands = {
      help: 'List all available terminal commands',
      bio: 'Executive summary & creative philosophy',
      skills: 'Inspect technical competencies and stack',
      projects: 'List flagship production projects',
      contact: 'Display direct communication channels',
      matrix: 'Engage full-screen matrix rain animation',
      particles: 'Switch background to Nebula particle constellation',
      warp: 'Engage warp speed starfield simulation',
      theme: 'Change theme: theme [dark | cyber | matrix | light]',
      sound: 'Toggle sound effects: sound [on | off]',
      'cat resume.txt': 'View executive summary resume',
      'sudo hire': 'Unlock the ultimate secret sequence 🎉',
      whoami: 'Display current user session',
      date: 'Print current UTC / Tokyo timestamp',
      clear: 'Clear the terminal output screen'
    };

    this.init();
  }

  init() {
    if (!this.modal || !this.input) return;

    // Command execution
    this.input.addEventListener('keydown', (e) => {
      SoundFX.playKeypress();

      if (e.key === 'Enter') {
        const cmd = this.input.value.trim();
        if (cmd) {
          this.history.push(cmd);
          this.historyIndex = this.history.length;
          this.executeCommand(cmd);
          this.input.value = '';
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        this.handleTabComplete();
      }
    });

    // Window controls
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.toggle(false));
    }

    if (this.minBtn) {
      this.minBtn.addEventListener('click', () => this.toggle(false));
    }

    if (this.maxBtn) {
      this.maxBtn.addEventListener('click', () => this.toggleMaximize());
    }

    // Draggable header
    if (this.header) {
      this.header.addEventListener('mousedown', (e) => {
        if (this.isMaximized) return;
        this.isDragging = true;
        const rect = this.modal.getBoundingClientRect();
        this.dragOffset.x = e.clientX - rect.left;
        this.dragOffset.y = e.clientY - rect.top;
      });

      window.addEventListener('mousemove', (e) => {
        if (!this.isDragging) return;
        this.modal.style.right = 'auto';
        this.modal.style.bottom = 'auto';
        this.modal.style.left = `${Math.max(10, e.clientX - this.dragOffset.x)}px`;
        this.modal.style.top = `${Math.max(10, e.clientY - this.dragOffset.y)}px`;
      });

      window.addEventListener('mouseup', () => {
        this.isDragging = false;
      });
    }

    // Print welcome banner
    this.printWelcome();
  }

  printWelcome() {
    this.printLine('====================================================', 'output');
    this.printLine('CRAFT_OS v3.8.4 [Interactive Portfolio CLI]', 'success');
    this.printLine('Type <span style="color:#06b6d4;font-weight:bold;">help</span> to inspect available commands, or <span style="color:#f43f5e;font-weight:bold;">sudo hire</span> to unlock.', 'output');
    this.printLine('====================================================', 'output');
  }

  toggle(forceState) {
    const shouldOpen = forceState !== undefined ? forceState : this.modal.classList.contains('hidden');
    if (shouldOpen) {
      this.modal.classList.remove('hidden');
      SoundFX.playModalOpen();
      setTimeout(() => this.input.focus(), 100);
    } else {
      this.modal.classList.add('hidden');
      SoundFX.playModalClose();
    }
  }

  toggleMaximize() {
    this.isMaximized = !this.isMaximized;
    if (this.isMaximized) {
      this.modal.style.width = 'calc(100vw - 3rem)';
      this.modal.style.height = 'calc(100vh - 8rem)';
      this.modal.style.top = '4rem';
      this.modal.style.left = '1.5rem';
      this.modal.style.right = 'auto';
      this.modal.style.bottom = 'auto';
    } else {
      this.modal.style.width = '580px';
      this.modal.style.height = '400px';
      this.modal.style.top = 'auto';
      this.modal.style.left = 'auto';
      this.modal.style.right = '2rem';
      this.modal.style.bottom = '5.5rem';
    }
  }

  handleTabComplete() {
    const val = this.input.value.toLowerCase().trim();
    if (!val) return;
    const match = Object.keys(this.commands).find(cmd => cmd.startsWith(val));
    if (match) {
      this.input.value = match;
    }
  }

  printLine(html, className = 'output') {
    const line = document.createElement('div');
    line.className = `terminal-line ${className}`;
    line.innerHTML = html;
    this.body.appendChild(line);
    this.body.scrollTop = this.body.scrollHeight;
  }

  executeCommand(rawCmd) {
    const cmd = rawCmd.toLowerCase().trim();
    this.printLine(`<span class="terminal-prompt">visitor@alex-vance:~$</span> ${rawCmd}`, 'prompt-echo');

    if (cmd === 'help') {
      let output = '<br><strong style="color:#38bdf8">AVAILABLE COMMANDS:</strong><br>';
      for (const [k, v] of Object.entries(this.commands)) {
        output += `  <span style="color:#a78bfa;display:inline-block;width:150px">${k}</span> ${v}<br>`;
      }
      this.printLine(output, 'output');
    } else if (cmd === 'bio') {
      this.printLine(`<br><strong style="color:#38bdf8">${PORTFOLIO_CONFIG.profile.name}</strong> — ${PORTFOLIO_CONFIG.profile.role}<br>${PORTFOLIO_CONFIG.profile.tagline}<br><br>Located in: ${PORTFOLIO_CONFIG.profile.location}<br>Status: ${PORTFOLIO_CONFIG.profile.availability}<br>`, 'output');
    } else if (cmd === 'skills') {
      let output = '<br><strong style="color:#38bdf8">TECHNICAL ARSENAL:</strong><br>';
      output += '├─ Frontend: Modern JS/TS, WebGL/Three.js, Canvas 2D, React, Next.js, CSS Architecture<br>';
      output += '├─ Backend: Node.js, Rust, Go, GraphQL, WebSockets, Distributed Systems<br>';
      output += '└─ Creative Tech: Web Audio API, Generative Math, Procedural Shaders, Performance Tuning<br>';
      this.printLine(output, 'output');
    } else if (cmd === 'projects') {
      let output = '<br><strong style="color:#38bdf8">FLAGSHIP SYSTEMS:</strong><br>';
      PORTFOLIO_CONFIG.projects.forEach((p, idx) => {
        output += `[${idx + 1}] <strong style="color:#a78bfa">${p.title}</strong> (${p.category}) — ${p.shortDesc}<br>`;
      });
      output += '<br>Run <em>cat resume.txt</em> or click project cards on the page for deep-dive case studies.<br>';
      this.printLine(output, 'output');
    } else if (cmd === 'contact') {
      this.printLine(`<br>Email: <a href="mailto:${PORTFOLIO_CONFIG.profile.email}" style="color:#06b6d4">${PORTFOLIO_CONFIG.profile.email}</a><br>GitHub: ${PORTFOLIO_CONFIG.profile.github}<br>LinkedIn: ${PORTFOLIO_CONFIG.profile.linkedin}<br>Discord: ${PORTFOLIO_CONFIG.profile.discord}<br>`, 'output');
    } else if (cmd === 'matrix') {
      if (bgCanvasInstance) bgCanvasInstance.setMode('matrix');
      this.printLine('[+] Cyber Matrix Rain mode activated.', 'success');
    } else if (cmd === 'particles') {
      if (bgCanvasInstance) bgCanvasInstance.setMode('nebula');
      this.printLine('[+] Nebula Particle Constellation mode activated.', 'success');
    } else if (cmd === 'warp') {
      if (bgCanvasInstance) bgCanvasInstance.setMode('warp');
      this.printLine('[+] Warp Speed Starfield engaged.', 'success');
    } else if (cmd.startsWith('theme')) {
      const parts = cmd.split(' ');
      const theme = parts[1];
      if (['dark', 'cyber', 'matrix', 'light'].includes(theme)) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio_theme', theme);
        this.printLine(`[+] Theme set to "${theme}".`, 'success');
      } else {
        this.printLine('Usage: theme [dark | cyber | matrix | light]', 'error');
      }
    } else if (cmd.startsWith('sound')) {
      const parts = cmd.split(' ');
      const val = parts[1];
      if (val === 'on' || val === 'off') {
        const shouldEnable = val === 'on';
        if (SoundFX.isEnabled() !== shouldEnable) {
          SoundFX.toggle();
        }
        this.printLine(`[+] Sound effects ${val.toUpperCase()}.`, 'success');
      } else {
        this.printLine('Usage: sound [on | off]', 'error');
      }
    } else if (cmd === 'cat resume.txt') {
      let output = '<br><strong style="color:#06b6d4">=== EXECUTIVE RESUME OVERVIEW ===</strong><br>';
      output += `Name: ${PORTFOLIO_CONFIG.profile.name}<br>`;
      output += `Title: ${PORTFOLIO_CONFIG.profile.role}<br>`;
      output += 'Summary: 7+ years delivering mission-critical web applications, high-throughput backend services, and award-winning interactive design.<br><br>';
      output += '<strong>Work History:</strong><br>';
      PORTFOLIO_CONFIG.timeline.forEach(t => {
        output += `• ${t.period} | ${t.role} @ ${t.company}<br>`;
      });
      this.printLine(output, 'output');
    } else if (cmd === 'sudo hire') {
      SoundFX.playSuccess();
      Confetti.fire({ count: 180 });
      this.printLine('<br><strong style="color:#10b981">✨ ACCESS GRANTED! EXECUTIVE CONTRACT UNLOCKED ✨</strong><br>Thank you for reaching out! Direct calendar invitation and priority response protocol initiated.<br>Opening contact portal...<br>', 'success');
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      }, 900);
    } else if (cmd === 'whoami') {
      this.printLine('guest@craft.dev (Visionary Creator & Innovator)', 'output');
    } else if (cmd === 'date') {
      this.printLine(new Date().toUTCString(), 'output');
    } else if (cmd === 'clear') {
      this.body.innerHTML = '';
      this.printWelcome();
    } else {
      this.printLine(`Command not found: "${rawCmd}". Type <strong style="color:#06b6d4">help</strong> for a list of commands.`, 'error');
    }
  }
}

let terminalInstance = null;
document.addEventListener('DOMContentLoaded', () => {
  terminalInstance = new CyberTerminal();
});
