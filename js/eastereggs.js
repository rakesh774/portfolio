/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — EASTER EGGS & COMMAND PALETTE
   Coffee energy boost, bug catching, Konami Code & Ctrl+K command palette
   ========================================================================== */

class EasterEggsManager {
  constructor() {
    this.coffeeClicks = 0;
    this.konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    this.konamiIdx = 0;

    this.paletteBackdrop = document.getElementById('cmdPaletteBackdrop');
    this.paletteInput = document.getElementById('cmdInput');
    this.paletteResults = document.getElementById('cmdResults');

    this.commands = [
      { label: 'About Me & Identity', hint: '#about', action: () => this.scrollTo('about') },
      { label: 'Skills & Tech Matrix', hint: '#skills', action: () => this.scrollTo('skills') },
      { label: 'Android Applications & DimpL', hint: '#android', action: () => this.scrollTo('android') },
      { label: 'AI & Smart Crop Doctor Hub', hint: '#ai-hub', action: () => this.scrollTo('ai-hub') },
      { label: 'Hardware & ESP32-C3 Bench', hint: '#hardware', action: () => this.scrollTo('hardware') },
      { label: 'The Maker\'s Sandbox', hint: '#experiments', action: () => this.scrollTo('experiments') },
      { label: 'Verified Certifications', hint: '#certs', action: () => this.scrollTo('certs') },
      { label: 'Developer Terminal CLI', hint: '#terminal', action: () => this.scrollTo('terminal') },
      { label: 'Contact & Social Links', hint: '#contact', action: () => this.scrollTo('contact') },
      { label: 'Drink Coffee (+10 Energy)', hint: 'Action', action: () => this.triggerCoffee() },
      { label: 'Toggle Ambient Lo-Fi Beats', hint: 'Audio', action: () => window.soundEngine.toggleBgm() },
      { label: 'The Forbidden Project', hint: 'Secret', action: () => this.openForbiddenProject() }
    ];

    this.init();
  }

  init() {
    this.setupCoffee();
    this.setupBug();
    this.setupKonami();
    this.setupCommandPalette();
  }

  scrollTo(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  setupCoffee() {
    const coffee = document.getElementById('easterCoffee');
    if (coffee) {
      coffee.addEventListener('click', () => this.triggerCoffee());
    }
  }

  triggerCoffee() {
    this.coffeeClicks++;
    if (window.characterController) {
      window.characterController.drinkCoffee();
    }
  }

  setupBug() {
    const bug = document.getElementById('easterBug');
    const bugGraphic = document.getElementById('deskBugGraphic');
    if (bug && bugGraphic) {
      bug.addEventListener('click', () => {
        bugGraphic.style.transform = 'translateY(-20px) scale(0) rotate(180deg)';
        bugGraphic.style.transition = 'all 0.3s ease';

        if (window.characterController) {
          window.characterController.reactBug();
        }

        setTimeout(() => {
          bugGraphic.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        }, 3500);
      });
    }
  }

  setupKonami() {
    document.addEventListener('keydown', (e) => {
      const key = e.key;
      if (key.toLowerCase() === this.konamiCode[this.konamiIdx].toLowerCase()) {
        this.konamiIdx++;
        if (this.konamiIdx === this.konamiCode.length) {
          this.konamiIdx = 0;
          this.openForbiddenProject();
        }
      } else {
        this.konamiIdx = 0;
      }
    });
  }

  openForbiddenProject() {
    if (window.soundEngine) window.soundEngine.playSecretUnlocked();
    alert("SECRET UNLOCKED: TVA TEMPAD 2.0\n\nDual ESP32-C3 co-processors with BLE mesh telemetry + 1.54\" 200x200 Ultra-low latency e-paper HUD with custom 3D printed mechanical sliding enclosure.");
  }

  setupCommandPalette() {
    const cmdPaletteBtn = document.getElementById('cmdPaletteBtn');

    if (cmdPaletteBtn) {
      cmdPaletteBtn.addEventListener('click', () => this.openPalette());
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openPalette();
      } else if (e.key === 'Escape' && this.paletteBackdrop && this.paletteBackdrop.classList.contains('open')) {
        this.closePalette();
      }
    });

    if (this.paletteBackdrop) {
      this.paletteBackdrop.addEventListener('click', (e) => {
        if (e.target === this.paletteBackdrop) this.closePalette();
      });
    }

    if (this.paletteInput) {
      this.paletteInput.addEventListener('input', (e) => {
        this.renderResults(e.target.value);
      });
    }
  }

  openPalette() {
    if (!this.paletteBackdrop || !this.paletteInput) return;
    this.paletteBackdrop.classList.add('open');
    this.paletteBackdrop.setAttribute('aria-hidden', 'false');
    this.paletteInput.value = '';
    this.paletteInput.focus();
    this.renderResults('');
    if (window.soundEngine) window.soundEngine.playClick();
  }

  closePalette() {
    if (!this.paletteBackdrop) return;
    this.paletteBackdrop.classList.remove('open');
    this.paletteBackdrop.setAttribute('aria-hidden', 'true');
  }

  renderResults(query) {
    if (!this.paletteResults) return;
    const q = query.toLowerCase().trim();
    const filtered = this.commands.filter(cmd => 
      cmd.label.toLowerCase().includes(q) || cmd.hint.toLowerCase().includes(q)
    );

    this.paletteResults.innerHTML = '';

    if (filtered.length === 0) {
      this.paletteResults.innerHTML = `<div style="padding:0.75rem; color:var(--text-muted); font-size:0.85rem; text-align:center;">No matching commands found.</div>`;
      return;
    }

    filtered.forEach((cmd, idx) => {
      const item = document.createElement('div');
      item.className = `cmd-item ${idx === 0 ? 'selected' : ''}`;
      item.innerHTML = `
        <span>${cmd.label}</span>
        <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--text-muted);">${cmd.hint}</span>
      `;
      item.addEventListener('click', () => {
        this.closePalette();
        cmd.action();
      });
      this.paletteResults.appendChild(item);
    });
  }
}

window.easterEggsManager = new EasterEggsManager();
