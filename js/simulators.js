/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — INTERACTIVE SIMULATORS
   1. ESP32-C3 200x200 E-Paper TemPad Device
   2. AI Crop Disease Detection Pipeline
   3. DIY A3 CNC Pen Plotter Canvas
   4. DimpL Android Music Player & Waveforms
   ========================================================================== */

class SimulatorsManager {
  constructor() {
    this.currentEPaperPage = 0;
    this.epaperPages = [
      {
        title: "TVA TEMPAD // NODE-01",
        line1: "DEVICE: ESP32-C3 MINI",
        line2: "DISPLAY: 1.54\" 200x200 EP",
        line3: "BLE: ONLINE  |  WIFI: READY",
        line4: "BATTERY: 87% [||||.]",
        footer: "[PREV]   [SELECT]   [NEXT]"
      },
      {
        title: "PHOTO FRAME MODE",
        line1: "IMG: workshop_lab.raw",
        line2: "RES: 200x200 1-bit Mono",
        line3: "ENCLOSURE: 3D Custom Print",
        line4: "POWER: Zero Static Draw",
        footer: "[PREV]   [SELECT]   [NEXT]"
      },
      {
        title: "TOUCH SENSOR BUS",
        line1: "SENSORS: 3x TTP223 Cap",
        line2: "PINOUT: GPIO 2, 3, 4",
        line3: "DEBOUNCE: 40ms Interrupt",
        line4: "STATUS: Calibrated OK",
        footer: "[PREV]   [SELECT]   [NEXT]"
      }
    ];

    this.cropSamples = {
      'healthy': {
        name: 'Tomato Leaf (Healthy)',
        confidence: '98.2%',
        fillWidth: '98%',
        status: 'Optimal / No Disease',
        classColor: '#059669',
        advice: 'Continue standard hydration and nitrogen soil balance.'
      },
      'early_blight': {
        name: 'Potato Leaf (Early Blight - Alternaria solani)',
        confidence: '81.6%',
        fillWidth: '81.6%',
        status: 'Early Blight Detected (Exp. Model)',
        classColor: '#d97706',
        advice: 'Recommended: Copper fungicide spray + prune lower leaves to prevent fungal spore spread.'
      },
      'late_blight': {
        name: 'Tomato Leaf (Late Blight - Phytophthora infestans)',
        confidence: '79.4%',
        fillWidth: '79.4%',
        status: 'Late Blight Detected (Exp. Model)',
        classColor: '#dc2626',
        advice: 'Urgent: Isolate infected crops, minimize canopy moisture, apply targeted bio-fungicide.'
      }
    };
  }

  // =========================================================================
  // 1. ESP32-C3 E-PAPER TEMPAD SIMULATOR
  // =========================================================================
  renderEPaper(containerId = 'tempadScreen') {
    const screen = document.getElementById(containerId);
    if (!screen) return;

    const page = this.epaperPages[this.currentEPaperPage];
    
    // Simulate E-Paper refresh flash
    screen.style.backgroundColor = '#1c1917';
    screen.style.color = '#ffffff';
    if (window.soundEngine) window.soundEngine.playEPaperRefresh();

    setTimeout(() => {
      screen.style.backgroundColor = '#e7e5e4';
      screen.style.color = '#1c1917';
      screen.innerHTML = `
        <div style="display:flex; justify-content:space-between; border-bottom:1px solid #1c1917; padding-bottom:3px; font-weight:700; font-size:0.75rem;">
          <span>${page.title}</span>
          <span>P.${this.currentEPaperPage + 1}/3</span>
        </div>
        <div style="margin:6px 0; font-size:0.78rem; line-height:1.4;">
          <div>${page.line1}</div>
          <div>${page.line2}</div>
          <div>${page.line3}</div>
          <div style="font-weight:700; margin-top:4px;">${page.line4}</div>
        </div>
        <div style="border-top:1px dashed #1c1917; padding-top:4px; font-size:0.68rem; text-align:center;">
          ${page.footer}
        </div>
      `;
    }, 180);
  }

  nextEPaperPage() {
    this.currentEPaperPage = (this.currentEPaperPage + 1) % this.epaperPages.length;
    this.renderEPaper();
  }

  prevEPaperPage() {
    this.currentEPaperPage = (this.currentEPaperPage - 1 + this.epaperPages.length) % this.epaperPages.length;
    this.renderEPaper();
  }

  // =========================================================================
  // 2. AI CROP DISEASE DETECTION SIMULATOR
  // =========================================================================
  runCropDetection(sampleKey) {
    const sample = this.cropSamples[sampleKey] || this.cropSamples['early_blight'];
    const outputBox = document.getElementById('cropOutputBox');
    const gaugeFill = document.getElementById('cropGaugeFill');
    const statusText = document.getElementById('cropStatusText');
    const adviceText = document.getElementById('cropAdviceText');

    if (!outputBox) return;

    if (window.soundEngine) window.soundEngine.playClick();

    // Step 1: Preprocessing animation
    outputBox.innerHTML = `<div>&gt; Preprocessing 224x224 RGB image...</div><div>&gt; Running TFLite MobileNetV2 inference...</div>`;

    setTimeout(() => {
      outputBox.innerHTML = `
        <div class="res-row"><strong>Target:</strong> ${sample.name}</div>
        <div class="res-row"><strong>Diagnosis:</strong> <span style="color:${sample.classColor}; font-weight:700;">${sample.status}</span></div>
        <div class="res-row"><strong>Confidence:</strong> ${sample.confidence}</div>
        <div class="res-row"><strong>Recommendation:</strong> <span id="cropAdviceText">${sample.advice}</span></div>
      `;
      if (gaugeFill) {
        gaugeFill.style.width = sample.fillWidth;
      }
      if (statusText) {
        statusText.innerText = `~${sample.confidence}`;
      }
    }, 450);
  }

  // =========================================================================
  // 3. DIY A3 CNC PEN PLOTTER SIMULATOR
  // =========================================================================
  initCncPlotter(canvasId = 'cncCanvas') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth || 400;
    canvas.height = 160;

    ctx.fillStyle = '#fafafa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw clean grid
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    this.cncCanvas = canvas;
    this.cncCtx = ctx;
  }

  plotShape(type = 'spiral') {
    if (!this.cncCtx) return;
    const ctx = this.cncCtx;
    const w = this.cncCanvas.width;
    const h = this.cncCanvas.height;

    ctx.fillStyle = 'rgba(250, 250, 250, 0.9)';
    ctx.fillRect(0, 0, w, h);

    if (window.soundEngine) window.soundEngine.playKeypress();

    let t = 0;
    const maxT = 90;
    const centerX = w / 2;
    const centerY = h / 2;

    const drawStep = () => {
      if (t >= maxT) return;

      ctx.beginPath();
      ctx.strokeStyle = '#e76f51';
      ctx.lineWidth = 2;

      if (type === 'spiral') {
        const r = t * 0.75;
        const angle = t * 0.25;
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        ctx.arc(x, y, 2, 0, Math.PI * 2);
      } else if (type === 'circuit') {
        const x = (t * 5) % (w - 20) + 10;
        const y = centerY + Math.sin(t * 0.4) * 35;
        ctx.rect(x - 2, y - 2, 4, 4);
      }

      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.stroke();

      t++;
      requestAnimationFrame(drawStep);
    };

    drawStep();
  }

  // =========================================================================
  // 4. DIMPL ANDROID AUDIO PLAYER
  // =========================================================================
  initDimplPlayer() {
    const playBtn = document.getElementById('dimplPlayBtn');
    const trackTitle = document.getElementById('dimplTrackTitle');
    const trackArtist = document.getElementById('dimplTrackArtist');
    const blendCode = document.getElementById('dimplFriendCode');

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        const isPlaying = window.soundEngine.toggleBgm();
        playBtn.innerText = isPlaying ? '||' : '>';
        if (trackTitle) {
          trackTitle.innerText = isPlaying ? 'Lo-Fi Chill (Synthesized)' : 'DimpL Audio Engine';
        }
        if (trackArtist) {
          trackArtist.innerText = isPlaying ? 'Procedural WebAudio Node' : 'SimpMusic Forked & Polished';
        }
      });
    }

    if (blendCode) {
      blendCode.addEventListener('click', () => {
        const randomCode = 'DMPL-' + Math.random().toString(36).substring(2, 7).toUpperCase();
        blendCode.innerText = `Blend Code: ${randomCode} (Copied)`;
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }
  }
}

window.simulatorsManager = new SimulatorsManager();
