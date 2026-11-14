/* ==========================================================================
   COMMAND PALETTE (CTRL+K / CMD+K)
   Spotlight fuzzy-finder and rapid action launcher
   ========================================================================== */

class CommandPalette {
  constructor() {
    this.backdrop = document.getElementById('cmd-palette-backdrop');
    this.input = document.getElementById('cmd-input');
    this.list = document.getElementById('cmd-results-list');
    this.selectedIndex = 0;
    this.items = [];

    this.actions = [
      // Navigation
      { category: 'Navigation', label: 'Jump to Hero', shortcut: '#hero', action: () => this.scrollTo('hero') },
      { category: 'Navigation', label: 'Jump to About (Bento Grid)', shortcut: '#about', action: () => this.scrollTo('about') },
      { category: 'Navigation', label: 'Jump to Projects & Systems', shortcut: '#projects', action: () => this.scrollTo('projects') },
      { category: 'Navigation', label: 'Jump to Skills & Synergy Simulator', shortcut: '#skills', action: () => this.scrollTo('skills') },
      { category: 'Navigation', label: 'Jump to Career Timeline', shortcut: '#experience', action: () => this.scrollTo('experience') },
      { category: 'Navigation', label: 'Jump to Creative Lab Experiments', shortcut: '#lab', action: () => this.scrollTo('lab') },
      { category: 'Navigation', label: 'Jump to Contact Portal', shortcut: '#contact', action: () => this.scrollTo('contact') },

      // System Actions
      { category: 'Actions', label: 'Toggle Sound Effects (Web Audio)', shortcut: 'Mute/Unmute', action: () => { SoundFX.toggle(); } },
      { category: 'Actions', label: 'Open Cyber Dev Terminal', shortcut: 'CLI', action: () => { if (terminalInstance) terminalInstance.toggle(true); } },
      { category: 'Actions', label: 'Copy Direct Email Address', shortcut: 'Clipboard', action: () => this.copyEmail() },
      { category: 'Actions', label: 'Celebrate with Confetti Burst', shortcut: '🎉', action: () => { Confetti.fire({ count: 150 }); SoundFX.playSuccess(); } },

      // Visual Modes
      { category: 'Canvas Mode', label: 'Switch to Nebula Particle Constellation', shortcut: 'Default', action: () => { if (bgCanvasInstance) bgCanvasInstance.setMode('nebula'); } },
      { category: 'Canvas Mode', label: 'Switch to Cyber Matrix Rain', shortcut: 'Hacker', action: () => { if (bgCanvasInstance) bgCanvasInstance.setMode('matrix'); } },
      { category: 'Canvas Mode', label: 'Switch to Warp Speed Starfield', shortcut: 'Sci-Fi', action: () => { if (bgCanvasInstance) bgCanvasInstance.setMode('warp'); } },

      // Themes
      { category: 'Themes', label: 'Theme: Obsidian Dark (Default)', shortcut: 'Dark', action: () => this.setTheme('dark') },
      { category: 'Themes', label: 'Theme: Cyberpunk Neon', shortcut: 'Neon', action: () => this.setTheme('cyber') },
      { category: 'Themes', label: 'Theme: Matrix Phosphor Green', shortcut: 'Green', action: () => this.setTheme('matrix') },
      { category: 'Themes', label: 'Theme: Titanium Light', shortcut: 'Light', action: () => this.setTheme('light') }
    ];

    this.init();
  }

  init() {
    if (!this.backdrop || !this.input || !this.list) return;

    // Global keyboard shortcut: Ctrl+K or Cmd+K
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggle();
      } else if (e.key === 'Escape' && this.isOpen()) {
        this.toggle(false);
      }
    });

    // Close on backdrop click
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) {
        this.toggle(false);
      }
    });

    // Filter input
    this.input.addEventListener('input', () => {
      this.filter(this.input.value);
    });

    // Keyboard navigation
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.selectedIndex = Math.min(this.selectedIndex + 1, this.items.length - 1);
        this.updateSelection();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
        this.updateSelection();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (this.items[this.selectedIndex]) {
          this.items[this.selectedIndex].action();
          this.toggle(false);
        }
      }
    });

    this.renderList(this.actions);
  }

  isOpen() {
    return this.backdrop.classList.contains('active');
  }

  toggle(force) {
    const shouldOpen = force !== undefined ? force : !this.isOpen();
    if (shouldOpen) {
      this.backdrop.classList.add('active');
      this.input.value = '';
      this.filter('');
      SoundFX.playModalOpen();
      setTimeout(() => this.input.focus(), 80);
    } else {
      this.backdrop.classList.remove('active');
      SoundFX.playModalClose();
    }
  }

  filter(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      this.renderList(this.actions);
      return;
    }

    const filtered = this.actions.filter(item => 
      item.label.toLowerCase().includes(q) || 
      item.category.toLowerCase().includes(q) ||
      item.shortcut.toLowerCase().includes(q)
    );

    this.renderList(filtered);
  }

  renderList(items) {
    this.items = items;
    this.selectedIndex = 0;
    this.list.innerHTML = '';

    if (items.length === 0) {
      this.list.innerHTML = '<li style="padding:1.5rem;text-align:center;color:var(--text-muted);font-family:var(--font-mono);font-size:0.85rem">No matching commands found.</li>';
      return;
    }

    let currentCategory = '';
    items.forEach((item, index) => {
      if (item.category !== currentCategory) {
        currentCategory = item.category;
        const catHeader = document.createElement('div');
        catHeader.className = 'cmd-group-title';
        catHeader.textContent = currentCategory;
        this.list.appendChild(catHeader);
      }

      const li = document.createElement('li');
      li.className = `cmd-item ${index === this.selectedIndex ? 'selected' : ''}`;
      li.innerHTML = `
        <div class="cmd-item-left">
          <svg class="cmd-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
          <span class="cmd-item-label">${item.label}</span>
        </div>
        <span class="cmd-item-shortcut">${item.shortcut}</span>
      `;

      li.addEventListener('click', () => {
        item.action();
        this.toggle(false);
      });

      li.addEventListener('mouseenter', () => {
        this.selectedIndex = index;
        this.updateSelection();
      });

      this.list.appendChild(li);
    });
  }

  updateSelection() {
    const renderedItems = this.list.querySelectorAll('.cmd-item');
    renderedItems.forEach((el, idx) => {
      if (idx === this.selectedIndex) {
        el.classList.add('selected');
        el.scrollIntoView({ block: 'nearest' });
      } else {
        el.classList.remove('selected');
      }
    });
  }

  scrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
    showToast(`Theme updated to ${theme.toUpperCase()}`);
    SoundFX.playToggle(true);
  }

  copyEmail() {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.profile.email).then(() => {
      showToast(`Copied ${PORTFOLIO_CONFIG.profile.email} to clipboard! ✨`);
      SoundFX.playSuccess();
    });
  }
}

let cmdPaletteInstance = null;
document.addEventListener('DOMContentLoaded', () => {
  cmdPaletteInstance = new CommandPalette();
});
