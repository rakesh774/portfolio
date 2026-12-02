/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — ADVANCED 3D HOLOGRAPHIC ID CARD CONTROLLER
   - Dynamic prismatic rainbow glare & specular light tracking
   - 3D double-sided flip mechanism (Front Bio <-> Back Academic Record)
   - Interactive Biometric Laser Scanner with audio telemetry
   - Multi-mode status switcher (Active Builder, AI Hub, Hardware, Android)
   - NFC Smart Chip signal pulse
   ========================================================================== */

class HologramCardController {
  constructor() {
    this.card = document.getElementById('hologramIdCard');
    this.flipBtn = document.getElementById('idFlipBtn');
    this.flipReturnBtn = document.getElementById('idFlipReturnBtn');
    this.photoFrame = document.getElementById('idPhotoFrame');
    this.scanBtn = document.getElementById('idScanBtn');
    this.bioTelemetry = document.getElementById('idBioTelemetry');
    this.statusPill = document.getElementById('idPhotoStatus');
    this.statusDot = document.getElementById('statusDot');
    this.statusText = document.getElementById('statusText');
    this.chipEmblem = document.getElementById('idChipEmblem');

    this.isFlipped = false;
    this.isScanning = false;
    this.statusIndex = 0;
    this.lastSoundTime = 0;

    // Builder mode statuses list
    this.statuses = [
      { text: "Active Builder • Vizag", color: "#10b981", shadow: "#10b981" },
      { text: "Training TFLite Model • AI Hub", color: "#a855f7", shadow: "#a855f7" },
      { text: "ESP32-C3 Firmware • Hardware Lab", color: "#f97316", shadow: "#f97316" },
      { text: "Jetpack Compose • Android Studio", color: "#06b6d4", shadow: "#06b6d4" }
    ];

    if (!this.card) return;
    this.init();
  }

  init() {
    // 1. Mouse & 3D Tilt + Specular Glare Tracking
    this.card.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.card.addEventListener('mouseleave', () => this.handleMouseLeave());
    this.card.addEventListener('mouseenter', () => this.handleMouseEnter());

    // Touch support
    this.card.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: true });
    this.card.addEventListener('touchend', () => this.handleMouseLeave());

    // 2. 3D Card Flip Triggers
    if (this.flipBtn) {
      this.flipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleFlip();
      });
    }

    if (this.flipReturnBtn) {
      this.flipReturnBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleFlip();
      });
    }

    // Double-click card surface to flip
    this.card.addEventListener('dblclick', () => this.toggleFlip());

    // 3. Biometric Laser Scanner
    if (this.scanBtn) {
      this.scanBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.triggerScan();
      });
    }

    if (this.photoFrame) {
      this.photoFrame.addEventListener('click', (e) => {
        // Prevent click if clicking the status pill
        if (e.target.closest('#idPhotoStatus')) return;
        this.triggerScan();
      });
    }

    // 4. Interactive Live Status Switcher
    if (this.statusPill) {
      this.statusPill.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cycleStatus();
      });
    }

    // 5. NFC Chip Tap Pulse
    if (this.chipEmblem) {
      this.chipEmblem.addEventListener('click', (e) => {
        e.stopPropagation();
        this.triggerNfcPulse();
      });
    }
  }

  handleMouseMove(e) {
    const rect = this.card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    // Dynamic Foil Position & Angle calculations
    const foilAngle = Math.round(115 + (x - 0.5) * 60 + (y - 0.5) * 30);
    const glareX = Math.round(x * 100);
    const glareY = Math.round(y * 100);

    this.card.style.setProperty('--foil-angle', `${foilAngle}deg`);
    this.card.style.setProperty('--foil-pos-x', `${glareX}%`);
    this.card.style.setProperty('--foil-pos-y', `${glareY}%`);
    this.card.style.setProperty('--glare-x', `${glareX}%`);
    this.card.style.setProperty('--glare-y', `${glareY}%`);

    // Subtle 3D Perspective Tilt (12 deg max)
    const tiltX = -(y - 0.5) * 12;
    const tiltY = (x - 0.5) * 12;

    const rotYBase = this.isFlipped ? 180 : 0;
    const netRotY = this.isFlipped ? (180 - tiltY) : tiltY;

    this.card.style.transform = `perspective(1400px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${netRotY.toFixed(2)}deg) translateY(-6px)`;
  }

  handleTouchMove(e) {
    if (!e.touches || !e.touches[0]) return;
    const touch = e.touches[0];
    const rect = this.card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (touch.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (touch.clientY - rect.top) / rect.height));

    const tiltX = -(y - 0.5) * 8;
    const tiltY = (x - 0.5) * 8;
    const netRotY = this.isFlipped ? (180 - tiltY) : tiltY;

    this.card.style.transform = `perspective(1400px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${netRotY.toFixed(2)}deg) translateY(-3px)`;
  }

  handleMouseLeave() {
    const rotY = this.isFlipped ? 180 : 0;
    this.card.style.transform = `perspective(1400px) rotateX(0deg) rotateY(${rotY}deg) translateY(0)`;
    this.card.style.transition = 'transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease';
  }

  handleMouseEnter() {
    this.card.style.transition = 'transform 0.12s ease-out, box-shadow 0.3s ease';

    const now = Date.now();
    if (now - this.lastSoundTime > 600 && window.soundEngine) {
      this.lastSoundTime = now;
      window.soundEngine.playClick();
    }
  }

  toggleFlip() {
    this.isFlipped = !this.isFlipped;
    this.card.classList.toggle('is-flipped', this.isFlipped);

    // Audio effect
    if (window.soundEngine) {
      if (typeof window.soundEngine.playCardFlip === 'function') {
        window.soundEngine.playCardFlip();
      } else {
        window.soundEngine.playStationOpen();
      }
    }
  }

  triggerScan() {
    if (this.isScanning || !this.photoFrame) return;
    this.isScanning = true;
    this.photoFrame.classList.add('is-scanning');

    if (window.soundEngine && typeof window.soundEngine.playScanChirp === 'function') {
      window.soundEngine.playScanChirp();
    }

    if (this.bioTelemetry) {
      this.bioTelemetry.classList.add('is-active');
    }

    // End scan after 2 cycles
    setTimeout(() => {
      this.photoFrame.classList.remove('is-scanning');
      this.isScanning = false;

      // Keep telemetry visible for a bit
      setTimeout(() => {
        if (this.bioTelemetry) {
          this.bioTelemetry.classList.remove('is-active');
        }
      }, 2500);
    }, 2800);
  }

  cycleStatus() {
    this.statusIndex = (this.statusIndex + 1) % this.statuses.length;
    const current = this.statuses[this.statusIndex];

    if (this.statusText) {
      this.statusText.innerHTML = current.text;
    }

    if (this.statusDot) {
      this.statusDot.style.backgroundColor = current.color;
      this.statusDot.style.boxShadow = `0 0 8px ${current.shadow}`;
    }

    // Audio click feedback
    if (window.soundEngine) {
      window.soundEngine.playClick();
    }

    // Brief scale bounce
    if (this.statusPill) {
      this.statusPill.style.transform = 'scale(1.08)';
      setTimeout(() => {
        this.statusPill.style.transform = '';
      }, 200);
    }
  }

  triggerNfcPulse() {
    if (!this.chipEmblem) return;

    this.chipEmblem.classList.remove('has-rippled');
    // Force reflow
    void this.chipEmblem.offsetWidth;
    this.chipEmblem.classList.add('has-rippled');

    if (window.soundEngine) {
      if (typeof window.soundEngine.playEPaperRefresh === 'function') {
        window.soundEngine.playEPaperRefresh();
      } else {
        window.soundEngine.playClick();
      }
    }
  }
}

// Instantiate controller when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.hologramCardController = new HologramCardController();
});
