/* ==========================================================================
   MAIN APPLICATION LOGIC
   Coordinates UI rendering, interactive state, modals, and events
   ========================================================================== */

// Global Toast Helper
function showToast(message, icon = '✦') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => toast.classList.add('active'));

  // Remove after 3.5s
  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// Scramble Text Animation Class
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#________';
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => this.resolve = resolve);
    this.queue = [];

    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 25);
      const end = start + Math.floor(Math.random() * 25);
      this.queue.push({ from, to, start, end, char: '' });
    }

    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = '';
    let complete = 0;

    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += `<span style="color:var(--accent-purple)">${char}</span>`;
      } else {
        output += from;
      }
    }

    this.el.innerHTML = output;

    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

// App Controller
class PortfolioApp {
  constructor() {
    this.init();
  }

  init() {
    this.setupTheme();
    this.setupClock();
    this.setupHeroScramble();
    this.renderProjects('all');
    this.setupProjectFilters();
    this.renderSkills('frontend');
    this.setupSkillsTabs();
    this.setupSynergySimulator();
    this.renderTimeline();
    this.renderTestimonials();
    this.setupContactForm();
    this.setupScrollSpy();
    this.setupLaserTimeline();
    this.setupScrollReveal();
    this.setupDockTooltips();
    this.setupAudioAndThemeToggles();
  }

  // 1. Theme Setup
  setupTheme() {
    const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  // 2. Real-time Telemetry Clock
  setupClock() {
    const clockEl = document.getElementById('telemetry-clock');
    const dialTimeEl = document.getElementById('dial-time');

    const updateTime = () => {
      const now = new Date();
      // Format Tokyo/Local time
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Tokyo',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      if (clockEl) clockEl.textContent = `${timeStr} JST`;
      if (dialTimeEl) dialTimeEl.textContent = timeStr;
    };

    updateTime();
    setInterval(updateTime, 1000);
  }

  // 3. Kinetic Text Scramble in Hero
  setupHeroScramble() {
    const el = document.getElementById('hero-scramble-text');
    if (!el) return;

    const scrambler = new TextScramble(el);
    const phrases = [
      'Creative Technologist',
      'Full-Stack Architect',
      'WebGL & 3D Specialist',
      'AI Systems Designer',
      'Design Engineer'
    ];
    let counter = 0;

    const nextPhrase = () => {
      scrambler.setText(phrases[counter]).then(() => {
        setTimeout(nextPhrase, 3000);
      });
      counter = (counter + 1) % phrases.length;
    };

    nextPhrase();
  }

  // 4. Projects Renderer & Modal
  renderProjects(filterCategory = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const filtered = filterCategory === 'all' 
      ? PORTFOLIO_CONFIG.projects 
      : PORTFOLIO_CONFIG.projects.filter(p => {
          if (filterCategory === 'fullstack') return p.category === 'Full-Stack';
          if (filterCategory === 'ai-webgl') return p.category === 'AI & WebGL';
          if (filterCategory === 'creative') return p.category === 'Creative Tools';
          return true;
        });

    filtered.forEach((p, index) => {
      const card = document.createElement('div');
      // Snappy immediate reveal so filter switches are instantaneous
      card.className = 'project-card reveal-on-scroll is-revealed';
      card.dataset.projectId = p.id;

      // Generative dynamic preview canvas texture
      const tagsHtml = p.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
      
      card.innerHTML = `
        <div class="project-thumb-wrapper">
          <div class="project-badges-overlay">
            <span class="badge badge-featured">${p.badge}</span>
            <span class="badge">${p.category}</span>
          </div>
          <div style="width:100%;height:100%;background:linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(6,182,212,0.15) 100%);display:flex;align-items:center;justify-content:center;position:relative;">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="${p.accent}" stroke-width="1.2" opacity="0.8">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
          </div>
          <div class="project-view-cue" title="Inspect Deep-Dive Case Study">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 3h6v6"></path>
              <path d="M10 14L21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </div>
        </div>

        <div class="project-body">
          <div class="project-category">${p.category}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-description">${p.shortDesc}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-footer">
            <span class="project-action-link">View Architecture & Metrics &rarr;</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        this.openProjectModal(p);
      });

      grid.appendChild(card);
    });
  }

  setupProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderProjects(btn.dataset.filter);
        SoundFX.playClick();
      });
    });
  }

  openProjectModal(project) {
    const modalBackdrop = document.getElementById('project-modal-backdrop');
    const modalTitle = document.getElementById('modal-project-title');
    const modalBadge = document.getElementById('modal-project-badge');
    const modalCategory = document.getElementById('modal-project-category');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalArchitecture = document.getElementById('modal-project-arch');
    const modalMetrics = document.getElementById('modal-project-metrics');
    const modalLive = document.getElementById('modal-live-link');
    const modalGithub = document.getElementById('modal-github-link');

    if (!modalBackdrop) return;

    modalTitle.textContent = project.title;
    modalBadge.textContent = project.badge;
    modalCategory.textContent = project.category;
    modalDesc.textContent = project.fullDesc;

    // Architecture list
    modalArchitecture.innerHTML = project.architecture
      .map(item => `<li style="margin-bottom:0.6rem;color:var(--text-secondary);"><span style="color:var(--accent-cyan);font-weight:bold;">▸</span> ${item}</li>`)
      .join('');

    // Metrics list
    modalMetrics.innerHTML = project.metrics
      .map(m => `<span class="badge badge-success" style="font-size:0.85rem;padding:0.4rem 0.8rem;">⚡ ${m}</span>`)
      .join(' ');

    modalLive.href = project.liveUrl;
    modalGithub.href = project.githubUrl;

    modalBackdrop.classList.add('active');
    SoundFX.playModalOpen();

    const closeBtn = document.getElementById('project-modal-close');
    const handleClose = () => {
      modalBackdrop.classList.remove('active');
      SoundFX.playModalClose();
    };

    closeBtn.onclick = handleClose;
    modalBackdrop.onclick = (e) => {
      if (e.target === modalBackdrop) handleClose();
    };
  }

  // 5. Skills Matrix & Tabs
  renderSkills(categoryKey) {
    const list = document.getElementById('skills-meter-list');
    if (!list) return;

    list.innerHTML = '';
    const skills = PORTFOLIO_CONFIG.skillCategories[categoryKey] || [];

    skills.forEach((s, idx) => {
      const item = document.createElement('div');
      item.className = 'skill-meter-item';
      item.innerHTML = `
        <div class="skill-meter-header">
          <span>${s.name}</span>
          <span class="skill-pct">${s.level}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" data-level="${s.level}" style="width: 0%"></div>
        </div>
        <span style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);">${s.note}</span>
      `;
      list.appendChild(item);
    });

    // Animate bars on next tick
    setTimeout(() => {
      list.querySelectorAll('.skill-fill').forEach(fill => {
        fill.style.width = `${fill.dataset.level}%`;
      });
    }, 100);
  }

  setupSkillsTabs() {
    const tabs = document.querySelectorAll('.skill-tab-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderSkills(tab.dataset.cat);
        SoundFX.playClick();
      });
    });
  }

  // 6. Skill Synergy Simulator
  setupSynergySimulator() {
    const chips = document.querySelectorAll('.synergy-chip');
    const titleEl = document.getElementById('synergy-output-title');
    const descEl = document.getElementById('synergy-output-desc');

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('selected');
        SoundFX.playClick();

        // Get all selected chips
        const selected = Array.from(document.querySelectorAll('.synergy-chip.selected')).map(c => c.textContent.trim());

        if (selected.length === 0) {
          titleEl.textContent = 'Select any 2 skills above';
          descEl.textContent = 'Click skills like Three.js, Web Audio, or Rust to simulate what kind of mission-critical systems Alex Vance crafts with that combination.';
          return;
        }

        // Find best match in synergy matrix
        let match = PORTFOLIO_CONFIG.synergyMatrix.find(item => 
          item.combo.every(tech => selected.some(s => s.toLowerCase().includes(tech.toLowerCase())))
        );

        if (!match) {
          match = {
            title: `Dynamic Synthesis: ${selected.slice(0, 2).join(' + ')}`,
            description: `Integrating ${selected.join(', ')} into a scalable, reactive architecture featuring decoupled message dispatching and sub-millisecond client telemetry.`
          };
        }

        titleEl.textContent = match.title;
        descEl.textContent = match.description;
      });
    });
  }

  // 7. Timeline Renderer
  renderTimeline() {
    const container = document.getElementById('timeline-items');
    if (!container) return;

    container.innerHTML = '';
    PORTFOLIO_CONFIG.timeline.forEach((t, idx) => {
      const item = document.createElement('div');
      item.className = 'timeline-item reveal-on-scroll';

      const achievementsHtml = t.achievements.map(a => `
        <li class="timeline-achievement">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>${a}</span>
        </li>
      `).join('');

      item.innerHTML = `
        <div class="timeline-node">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        </div>
        <div class="timeline-card">
          <div class="timeline-period">${t.period}</div>
          <h3 class="timeline-role">${t.role}</h3>
          <div class="timeline-company">${t.company} — <span style="color:var(--text-muted);font-size:0.85rem">${t.location}</span></div>
          <ul class="timeline-achievements">${achievementsHtml}</ul>
        </div>
      `;

      container.appendChild(item);
    });
  }

  // 8. Testimonials Marquee
  renderTestimonials() {
    const track = document.getElementById('marquee-track');
    if (!track) return;

    // Render 2 sets for seamless infinite loop
    const renderCards = () => {
      return PORTFOLIO_CONFIG.testimonials.map(item => `
        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-quote">“${item.quote}”</p>
          <div class="testimonial-author">
            <div class="author-avatar">${item.avatarText}</div>
            <div class="author-details">
              <span class="author-name">${item.author}</span>
              <span class="author-role">${item.role}</span>
            </div>
          </div>
        </div>
      `).join('');
    };

    track.innerHTML = renderCards() + renderCards();
  }

  // 9. Contact Form & Quick Actions
  setupContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        if (!name || !email || !message) {
          showToast('Please fill out all required fields.');
          return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Transmitting Message... ⚡';
        submitBtn.disabled = true;

        setTimeout(() => {
          SoundFX.playSuccess();
          Confetti.fire({ count: 160 });
          showToast(`Transmission received, ${name}! Alex will respond shortly. ✨`);
          form.reset();
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 1200);
      });
    }

    // Quick Connect Buttons
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', (e) => {
        e.preventDefault();
        navigator.clipboard.writeText(PORTFOLIO_CONFIG.profile.email).then(() => {
          showToast(`Copied ${PORTFOLIO_CONFIG.profile.email} to clipboard!`);
          SoundFX.playSuccess();
        });
      });
    }

    const copyDiscordBtn = document.getElementById('copy-discord-btn');
    if (copyDiscordBtn) {
      copyDiscordBtn.addEventListener('click', (e) => {
        e.preventDefault();
        navigator.clipboard.writeText(PORTFOLIO_CONFIG.profile.discord).then(() => {
          showToast(`Copied Discord handle (${PORTFOLIO_CONFIG.profile.discord})!`);
          SoundFX.playSuccess();
        });
      });
    }
  }

  // 10. Dynamic Glowing Laser Timeline & Scroll Spy (Unified 60fps RAF Throttle)
  setupLaserTimeline() {
    // Handled in setupScrollSpy for zero layout thrashing
  }

  // 11. High-Performance Scroll Handler (Zero Reflow on Scroll)
  setupScrollSpy() {
    const navbar = document.querySelector('.navbar');
    const dockItems = document.querySelectorAll('.dock-item');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const timeline = document.getElementById('timeline');
    const laserActive = document.getElementById('timeline-laser-active');

    let isTicking = false;
    let cachedTimelineTop = 0;
    let cachedTimelineHeight = 0;

    const measureTimeline = () => {
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        cachedTimelineTop = rect.top + window.scrollY;
        cachedTimelineHeight = timeline.offsetHeight;
      }
    };
    measureTimeline();
    window.addEventListener('resize', measureTimeline, { passive: true });

    const onScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // 1. Navbar blur
      if (scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // 2. Timeline laser fill (cached metrics, zero layout reflow!)
      if (laserActive && cachedTimelineHeight > 0) {
        const topDiff = scrollY + windowHeight - cachedTimelineTop;
        if (topDiff > 0 && topDiff < cachedTimelineHeight + windowHeight) {
          const pct = Math.min(Math.max((topDiff / (cachedTimelineHeight + windowHeight * 0.35)) * 100, 0), 100);
          laserActive.style.height = `${pct}%`;
        }
      }

      // 3. Active dock section
      let currentSection = '';
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (scrollY >= sec.offsetTop - 240) {
          currentSection = sec.id;
          break;
        }
      }

      dockItems.forEach(item => {
        if (item.getAttribute('href') === `#${currentSection}`) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      isTicking = false;
    };

    window.addEventListener('scroll', () => {
      if (!isTicking) {
        isTicking = true;
        requestAnimationFrame(onScroll);
      }
    }, { passive: true });
  }

  // 12. Instant & Snappy Scroll Reveal Animations
  setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target); // Unobserve to release memory
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

    reveals.forEach(el => observer.observe(el));

    // Immediately reveal everything in or near the viewport on load
    const vh = window.innerHeight;
    reveals.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 100) {
        el.classList.add('is-revealed');
      }
    });
  }

  // 13. Tooltip for Dock
  setupDockTooltips() {
    const dock = document.querySelector('.floating-dock');
    if (!dock) return;
  }

  // 14. Audio & Theme Toggles
  setupAudioAndThemeToggles() {
    const soundToggleNav = document.getElementById('sound-toggle-nav');
    const soundToggleDock = document.getElementById('sound-toggle-dock');
    const themeToggleNav = document.getElementById('theme-toggle-nav');
    const themeToggleDock = document.getElementById('theme-toggle-dock');
    const terminalTrigger = document.getElementById('terminal-trigger-dock');
    const cmdTriggerNav = document.getElementById('cmd-trigger-nav');

    // Update sound icons
    const updateSoundIcons = (enabled) => {
      const iconHtml = enabled
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

      if (soundToggleNav) soundToggleNav.innerHTML = iconHtml;
      if (soundToggleDock) soundToggleDock.innerHTML = iconHtml + '<span class="dock-tooltip">Sound FX</span>';
    };

    updateSoundIcons(SoundFX.isEnabled());

    window.addEventListener('soundToggled', (e) => {
      updateSoundIcons(e.detail.enabled);
      showToast(`Audio FX ${e.detail.enabled ? 'Enabled' : 'Muted'}`);
    });

    if (soundToggleNav) soundToggleNav.addEventListener('click', () => SoundFX.toggle());
    if (soundToggleDock) soundToggleDock.addEventListener('click', () => SoundFX.toggle());

    // Theme toggler (cycles: dark -> cyber -> matrix -> light -> dark)
    const themes = ['dark', 'cyber', 'matrix', 'light'];
    const cycleTheme = () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextIndex = (themes.indexOf(current) + 1) % themes.length;
      const nextTheme = themes[nextIndex];

      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('portfolio_theme', nextTheme);
      showToast(`Theme: ${nextTheme.toUpperCase()}`);
      SoundFX.playToggle(true);
    };

    if (themeToggleNav) themeToggleNav.addEventListener('click', cycleTheme);
    if (themeToggleDock) themeToggleDock.addEventListener('click', cycleTheme);

    // Terminal launcher
    if (terminalTrigger) {
      terminalTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        if (terminalInstance) terminalInstance.toggle();
      });
    }

    // Command palette launcher
    if (cmdTriggerNav) {
      cmdTriggerNav.addEventListener('click', () => {
        if (cmdPaletteInstance) cmdPaletteInstance.toggle(true);
      });
    }
  }
}

// Instantiate on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new PortfolioApp();
});
