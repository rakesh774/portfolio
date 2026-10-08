/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — MODAL & STATION CONTENT ENGINE
   Clean text and vector templates without emojis
   ========================================================================== */

class ModalManager {
  constructor() {
    this.backdrop = document.getElementById('modalBackdrop');
    this.dialog = document.getElementById('modalDialog');
    this.body = document.getElementById('modalBody');
    this.title = document.getElementById('modalTitle');
    this.badge = document.getElementById('modalStationBadge');
    this.closeBtn = document.getElementById('modalCloseBtn');
    this.maximizeBtn = document.getElementById('modalMaximizeBtn');

    this.isOpen = false;
    this.isMaximized = false;
    this.currentStation = null;

    this.init();
  }

  init() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.maximizeBtn) {
      this.maximizeBtn.addEventListener('click', () => {
        this.isMaximized = !this.isMaximized;
        if (this.dialog) this.dialog.classList.toggle('maximized', this.isMaximized);
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    if (this.backdrop) {
      this.backdrop.addEventListener('click', (e) => {
        if (e.target === this.backdrop) this.close();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) this.close();
    });
  }

  openStation(stationKey) {
    this.currentStation = stationKey;
    const content = this.getStationTemplate(stationKey);
    if (!content || !this.badge || !this.title || !this.body || !this.backdrop) return;

    this.badge.innerText = content.badge;
    this.title.innerText = content.title;
    this.body.innerHTML = content.html;

    this.backdrop.classList.add('open');
    this.backdrop.setAttribute('aria-hidden', 'false');
    this.isOpen = true;

    if (window.soundEngine) window.soundEngine.playStationOpen();

    if (stationKey === 'electronics') {
      window.simulatorsManager.renderEPaper();
      window.simulatorsManager.initCncPlotter();
    } else if (stationKey === 'phone' || stationKey === 'headphones') {
      window.simulatorsManager.initDimplPlayer();
    }
  }

  close() {
    if (!this.isOpen || !this.backdrop) return;
    this.backdrop.classList.remove('open');
    this.backdrop.setAttribute('aria-hidden', 'true');
    this.isOpen = false;
    if (window.soundEngine) window.soundEngine.playClick();
  }

  getStationTemplate(key) {
    switch (key) {
      case 'laptop':
        return {
          badge: 'STATION_01 // IDENTITY',
          title: 'About Rakesh Koppula & Core Identity',
          html: `
            <div class="about-grid">
              <div class="identity-card">
                <div class="identity-header">
                  <div class="avatar-large">&lt;RK/&gt;</div>
                  <div class="identity-info">
                    <h3>Rakesh Koppula</h3>
                    <p>B.Tech in AI & Data Science (3rd Year)</p>
                    <span class="badge-status">[ACTIVE BUILDER]</span>
                  </div>
                </div>
                <p style="font-size:0.88rem; line-height:1.6; color:var(--text-muted); margin-bottom:1rem;">
                  3rd-year engineering student at <strong>VIIT Duvvada (JNTUK affiliated)</strong> building practical software and hardware solutions.
                </p>
                <div class="identity-meta-list">
                  <div class="meta-item"><span class="meta-label">Location</span><span class="meta-val">Visakhapatnam, India</span></div>
                  <div class="meta-item"><span class="meta-label">Degree</span><span class="meta-val">B.Tech AI & Data Science (2023–2027)</span></div>
                  <div class="meta-item"><span class="meta-label">College</span><span class="meta-val">Vignan's IIT (VIIT, Duvvada)</span></div>
                </div>
              </div>
            </div>
          `
        };
      default:
        return null;
    }
  }
}

window.modalManager = new ModalManager();
