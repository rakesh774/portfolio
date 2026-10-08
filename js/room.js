/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — 2D ROOM & AMBIENT CANVAS MANAGER
   Particle engine, realtime wall clock, theme switcher & station navigation
   ========================================================================== */

class RoomManager {
  constructor() {
    this.canvas = document.getElementById('ambientCanvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.particles = [];
    this.numParticles = 30;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.clockHour = document.getElementById('clockHour');
    this.clockMin = document.getElementById('clockMin');
    this.clockSec = document.getElementById('clockSec');

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.animate();

    this.startClock();
    this.setupThemes();
  }

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.numParticles; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -Math.random() * 0.5 - 0.2,
        alpha: Math.random() * 0.5 + 0.15,
        color: Math.random() > 0.5 ? '#e76f51' : '#059669'
      });
    }
  }

  animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let p of this.particles) {
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fill();

      p.x += p.speedX;
      p.y += p.speedY;

      if (p.y < -10) p.y = this.height + 10;
      if (p.x < -10) p.x = this.width + 10;
      if (p.x > this.width + 10) p.x = -10;
    }

    requestAnimationFrame(() => this.animate());
  }

  startClock() {
    const updateClock = () => {
      const now = new Date();
      const s = now.getSeconds();
      const m = now.getMinutes();
      const h = now.getHours();

      const sDeg = (s / 60) * 360;
      const mDeg = (m / 60) * 360 + (s / 60) * 6;
      const hDeg = ((h % 12) / 12) * 360 + (m / 60) * 30;

      if (this.clockSec) this.clockSec.style.transform = `rotate(${sDeg}deg)`;
      if (this.clockMin) this.clockMin.style.transform = `rotate(${mDeg}deg)`;
      if (this.clockHour) this.clockHour.style.transform = `rotate(${hDeg}deg)`;
    };

    updateClock();
    setInterval(updateClock, 1000);
  }

  setupThemes() {
    const themeBtns = document.querySelectorAll('.theme-toggle-btn');
    themeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        themeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const theme = btn.getAttribute('data-theme');
        document.body.className = `theme-${theme}`;

        if (window.soundEngine) window.soundEngine.playClick();
        if (window.characterController) {
          window.characterController.say(`Switched theme to ${theme.toUpperCase()} style.`, 2500);
        }
      });
    });
  }
}

window.roomManager = new RoomManager();
