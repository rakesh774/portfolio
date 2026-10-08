/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — SCROLL ANIMATION & OBJECT PARALLAX ENGINE
   60fps requestAnimationFrame scroll-driven transforms & object movements
   ========================================================================== */

class ScrollAnimationEngine {
  constructor() {
    this.ticking = false;
    this.scrollY = window.scrollY || window.pageYOffset;
    this.prevScrollY = this.scrollY;
    this.scrollVelocity = 0;
    this.windowHeight = window.innerHeight;
    this.windowWidth = window.innerWidth;

    // Mouse coordinates for 3D cursor tilt parallax
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;

    // Elements cache
    this.heroIsland = document.getElementById('isoIsland');
    this.heroIslandWrap = document.querySelector('.hero-iso-island-wrap');
    this.heroChips = document.querySelectorAll('.floating-iso-chip');
    this.isoGridBg = document.querySelector('.iso-grid-bg');
    this.heroSection = document.getElementById('hero');

    // Section Elements
    this.aboutSection = document.getElementById('about');
    this.pillarBoxes = document.querySelectorAll('.pillar-box');
    this.timelineCard = document.querySelector('.timeline-card');
    this.timelineSteps = document.querySelector('.timeline-steps');
    this.timelineNodes = document.querySelectorAll('.timeline-node');

    this.skillsSection = document.getElementById('skills');
    this.skillCards = document.querySelectorAll('.skill-card');
    this.skillBars = document.querySelectorAll('.skill-bar-prog');

    this.androidSection = document.getElementById('android');
    this.phoneWrapper = document.querySelector('.iso-phone-wrapper');
    this.phoneFrame = document.querySelector('.iso-phone-device');
    this.visualizerBars = document.querySelectorAll('.live-visualizer span');
    this.dimplVinyl = document.getElementById('dimplVinyl');
    this.phoneHud = document.querySelector('.phone-floating-hud');

    this.aiSection = document.getElementById('ai-hub');
    this.pipeNodes = document.querySelectorAll('.pipe-node');
    this.pipelineFlow = document.querySelector('.pipeline-flow');
    this.dataPacket = document.querySelector('.stream-data-packet');

    this.hardwareSection = document.getElementById('hardware');
    this.hardwareCards = document.querySelectorAll('.hardware-grid .iso-card');
    this.tempadFrame = document.querySelector('.tempad-white-frame');
    this.cncCanvas = document.getElementById('cncCanvas');
    this.cncCarriage = document.getElementById('cncCarriage');
    this.cncCoords = document.getElementById('cncCoords');

    // Station guidance state
    this.lastAnnouncedStation = 'hero';
    this.stationSpeechTimeout = null;

    this.init();
  }

  init() {
    this.injectTimelineProgressBar();
    this.injectAmbientDecorTokens();
    this.initPlotterScrollSupport();

    window.addEventListener('resize', () => {
      this.windowHeight = window.innerHeight;
      this.windowWidth = window.innerWidth;
    }, { passive: true });

    window.addEventListener('scroll', () => {
      this.scrollY = window.scrollY || window.pageYOffset;
      this.requestTick();
    }, { passive: true });

    // Interactive 3D Cursor Parallax
    window.addEventListener('mousemove', (e) => {
      this.targetMouseX = (e.clientX / (this.windowWidth || 1) - 0.5) * 2;
      this.targetMouseY = (e.clientY / (this.windowHeight || 1) - 0.5) * 2;
      this.requestTick();
    }, { passive: true });

    // Initial run
    this.update();
  }

  injectTimelineProgressBar() {
    if (this.timelineSteps && !document.getElementById('timelineProgressLine')) {
      const line = document.createElement('div');
      line.id = 'timelineProgressLine';
      line.className = 'timeline-progress-line';
      this.timelineSteps.appendChild(line);
    }
  }

  injectAmbientDecorTokens() {
    // Inject subtle floating geometric tech tokens into sections that drift on scroll
    const sectionsToDecorate = [
      { id: 'about', token: '{...}', label: 'Clean Code', class: 'decor-code', offset: -0.15 },
      { id: 'skills', token: '&lt;dev/&gt;', label: 'Full Stack', class: 'decor-stack', offset: 0.12 },
      { id: 'android', token: '⚡ KOTLIN', label: 'Async Audio', class: 'decor-android', offset: -0.18 },
      { id: 'ai-hub', token: 'λ TFLite', label: 'Quantized', class: 'decor-ai', offset: 0.16 },
      { id: 'hardware', token: '⬡ ESP32', label: 'Capacitive Bus', class: 'decor-hardware', offset: -0.14 }
    ];

    sectionsToDecorate.forEach(item => {
      const sec = document.getElementById(item.id);
      if (sec && !sec.querySelector(`.scroll-ambient-decor.${item.class}`)) {
        const decor = document.createElement('div');
        decor.className = `scroll-ambient-decor ${item.class}`;
        decor.dataset.scrollFactor = item.offset;
        decor.innerHTML = `<span>${item.token}</span><small>${item.label}</small>`;
        sec.appendChild(decor);
      }
    });

    this.ambientDecors = document.querySelectorAll('.scroll-ambient-decor');
  }

  initPlotterScrollSupport() {
    this.lastDrawnScroll = 0;
  }

  requestTick() {
    if (!this.ticking) {
      requestAnimationFrame(() => {
        this.update();
        this.ticking = false;
      });
      this.ticking = true;
    }
  }

  update() {
    const scroll = this.scrollY;
    this.scrollVelocity = scroll - this.prevScrollY;
    this.prevScrollY = scroll;

    // Smooth lerp mouse coordinates
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.1;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.1;

    // 1. Hero 3D Island & Chips Parallax
    this.updateHeroMotion(scroll);

    // 2. Section Objects Parallax & Interactions
    this.updateAboutMotion(scroll);
    this.updateSkillsMotion(scroll);
    this.updateAndroidMotion(scroll);
    this.updateAiPipelineMotion(scroll);
    this.updateHardwareMotion(scroll);

    // 3. Ambient Floating Decor Tokens
    this.updateAmbientDecors(scroll);

    // 4. Character Station Guidance on Scrolling
    this.updateStationGuidance(scroll);
  }

  updateHeroMotion(scroll) {
    if (!this.heroSection) return;
    const heroRect = this.heroSection.getBoundingClientRect();

    // Only compute if hero is near viewport
    if (heroRect.bottom > -100) {
      const scrollProgress = Math.min(Math.max(scroll / (this.windowHeight || 800), 0), 1.5);

      // 3D perspective tilt on Island card compounding mouse movement + scroll
      if (this.heroIsland) {
        const tiltX = (10 - scrollProgress * 14 - this.mouseY * 7).toFixed(2);
        const tiltY = (-12 + scrollProgress * 12 + this.mouseX * 7).toFixed(2);
        const translateY = (scroll * 0.14).toFixed(1);
        const scale = (1 - scrollProgress * 0.04).toFixed(3);
        this.heroIsland.style.transform = `translateY(${translateY}px) perspective(1100px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;
      }

      // Parallax on Floating Badges around the Island
      if (this.heroChips && this.heroChips.length >= 3) {
        // Chip 1: Crop AI (top right) moves up and right
        const c1X = (scroll * 0.15 + this.mouseX * 8).toFixed(1);
        const c1Y = (-scroll * 0.22 + this.mouseY * 8).toFixed(1);
        this.heroChips[0].style.transform = `translate3d(${c1X}px, ${c1Y}px, 0)`;

        // Chip 2: DimpL Audio (bottom left) moves down and left
        const c2X = (-scroll * 0.12 - this.mouseX * 6).toFixed(1);
        const c2Y = (scroll * 0.2 - this.mouseY * 6).toFixed(1);
        this.heroChips[1].style.transform = `translate3d(${c2X}px, ${c2Y}px, 0)`;

        // Chip 3: ESP32-C3 (middle right) drifts outwards
        const c3X = (scroll * 0.2 + this.mouseX * 10).toFixed(1);
        const c3Y = (scroll * 0.08 + this.mouseY * 6).toFixed(1);
        this.heroChips[2].style.transform = `translate3d(${c3X}px, ${c3Y}px, 0)`;
      }

      // Ambient dot grid drift
      if (this.isoGridBg) {
        this.isoGridBg.style.transform = `translateY(${(scroll * 0.18).toFixed(1)}px)`;
      }
    }
  }

  updateAboutMotion(scroll) {
    if (!this.aboutSection) return;
    const rect = this.aboutSection.getBoundingClientRect();
    if (rect.top < this.windowHeight && rect.bottom > 0) {
      const progress = Math.max(0, Math.min(1, (this.windowHeight - rect.top) / (rect.height + this.windowHeight)));

      // Staggered movement of 3 technical pillars
      if (this.pillarBoxes && this.pillarBoxes.length >= 3) {
        const shift1 = ((progress - 0.5) * -18).toFixed(1);
        const shift2 = ((progress - 0.5) * -8).toFixed(1);
        const shift3 = ((progress - 0.5) * 6).toFixed(1);

        this.pillarBoxes[0].style.transform = `translateY(${shift1}px)`;
        this.pillarBoxes[1].style.transform = `translateY(${shift2}px)`;
        this.pillarBoxes[2].style.transform = `translateY(${shift3}px)`;
      }

      // Timeline connector fill line
      const timelineLine = document.getElementById('timelineProgressLine');
      if (this.timelineSteps && timelineLine) {
        const stepRect = this.timelineSteps.getBoundingClientRect();
        if (stepRect.top < this.windowHeight * 0.85) {
          const stepProgress = Math.max(0, Math.min(1, (this.windowHeight * 0.85 - stepRect.top) / (stepRect.height * 0.8 || 1)));
          timelineLine.style.width = `${(stepProgress * 100).toFixed(1)}%`;

          // Activate markers as progress passes them
          if (this.timelineNodes) {
            this.timelineNodes.forEach((node, idx) => {
              const marker = node.querySelector('.node-marker');
              if (marker) {
                const threshold = (idx + 0.3) / this.timelineNodes.length;
                if (stepProgress >= threshold) {
                  marker.classList.add('active');
                } else if (idx < this.timelineNodes.length - 1) {
                  marker.classList.remove('active');
                }
              }
            });
          }
        }
      }
    }
  }

  updateSkillsMotion(scroll) {
    if (!this.skillsSection) return;
    const rect = this.skillsSection.getBoundingClientRect();
    if (rect.top < this.windowHeight && rect.bottom > 0) {
      const progress = (this.windowHeight - rect.top) / (rect.height + this.windowHeight);

      // Staggered float on skill cards with slight lateral tilt
      this.skillCards.forEach((card, index) => {
        const factor = (index % 3 - 1) * 12;
        const offsetY = ((progress - 0.5) * factor).toFixed(1);
        card.style.transform = `translateY(${offsetY}px)`;
      });

      // Expand progress bars when in view
      if (rect.top < this.windowHeight * 0.75) {
        this.skillBars.forEach(bar => {
          if (!bar.classList.contains('bar-animated')) {
            bar.classList.add('bar-animated');
          }
        });
      }
    }
  }

  updateAndroidMotion(scroll) {
    if (!this.androidSection) return;
    const rect = this.androidSection.getBoundingClientRect();
    if (rect.top < this.windowHeight && rect.bottom > 0) {
      const progress = (this.windowHeight - rect.top) / (rect.height + this.windowHeight);

      // Phone 3D tilt & float on scroll + mouse cursor
      if (this.phoneWrapper) {
        const translateY = ((progress - 0.5) * -40).toFixed(1);
        const rotY = ((progress - 0.5) * 8 + this.mouseX * 5).toFixed(1);
        const rotZ = ((progress - 0.5) * -3).toFixed(1);
        this.phoneWrapper.style.transform = `translateY(${translateY}px) perspective(900px) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;
      }

      // Rotate vinyl disc faster with scroll velocity
      if (this.dimplVinyl) {
        const scrollBoost = Math.min(Math.abs(this.scrollVelocity) * 0.3, 4);
        const speed = Math.max(1.5, 6 - scrollBoost);
        this.dimplVinyl.style.animationDuration = `${speed.toFixed(1)}s`;
      }

      // Visualizer height modulation based on scroll velocity
      if (this.visualizerBars && Math.abs(this.scrollVelocity) > 2) {
        const boost = Math.min(Math.abs(this.scrollVelocity) * 0.8, 14);
        this.visualizerBars.forEach((bar, i) => {
          bar.style.height = `${Math.min(24, 6 + boost + (i % 4) * 3)}px`;
        });
      }
    }
  }

  updateAiPipelineMotion(scroll) {
    if (!this.aiSection) return;
    const rect = this.aiSection.getBoundingClientRect();
    if (rect.top < this.windowHeight && rect.bottom > 0) {
      const progress = (this.windowHeight - rect.top) / (rect.height + this.windowHeight);

      // Sequence activate pipeline nodes on scroll
      if (this.pipeNodes && this.pipeNodes.length > 0) {
        const activeIndex = Math.min(Math.floor(progress * 4.2), 3);
        this.pipeNodes.forEach((node, idx) => {
          if (idx <= activeIndex) {
            node.classList.add('pipe-active');
          } else {
            node.classList.remove('pipe-active');
          }
        });
      }

      // Accelerate data packet stream when scrolling fast
      if (this.dataPacket) {
        if (Math.abs(this.scrollVelocity) > 3) {
          this.dataPacket.style.animationDuration = '1.8s';
        } else {
          this.dataPacket.style.animationDuration = '3.5s';
        }
      }
    }
  }

  updateHardwareMotion(scroll) {
    if (!this.hardwareSection) return;
    const rect = this.hardwareSection.getBoundingClientRect();
    if (rect.top < this.windowHeight && rect.bottom > 0) {
      const progress = (this.windowHeight - rect.top) / (rect.height + this.windowHeight);

      // TemPad frame tilt
      if (this.tempadFrame) {
        const tilt = ((progress - 0.5) * -8).toFixed(1);
        this.tempadFrame.style.transform = `translateY(${tilt}px)`;
      }

      // Live pen plotter carriage & coordinate updates
      if (this.cncCanvas) {
        const w = this.cncCanvas.width || 380;
        const h = this.cncCanvas.height || 160;
        const penX = (((progress * 1.8) % 1) * (w - 40) + 20).toFixed(1);
        const penY = (h / 2 + Math.sin(progress * 14) * 28).toFixed(1);

        if (this.cncCarriage) {
          this.cncCarriage.style.transform = `translate(${penX}px, ${penY}px)`;
        }

        if (this.cncCoords && Math.abs(this.scrollVelocity) > 0.5) {
          this.cncCoords.innerHTML = `GRBL v1.1f &bull; X: ${penX}mm &bull; Y: ${penY}mm &bull; FEED: 1200`;
        }
      }

      // Live pen plotter canvas scroll-draw simulation
      if (this.cncCanvas && window.simulatorsManager && window.simulatorsManager.cncCtx) {
        if (Math.abs(scroll - this.lastDrawnScroll) > 35) {
          this.lastDrawnScroll = scroll;
          const ctx = window.simulatorsManager.cncCtx;
          const w = this.cncCanvas.width;
          const h = this.cncCanvas.height;
          const penX = ((progress * 1.8) % 1) * (w - 40) + 20;
          const penY = h / 2 + Math.sin(progress * 14) * 28;

          ctx.strokeStyle = '#e76f51';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(penX, penY, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#e76f51';
          ctx.fill();
        }
      }
    }
  }

  updateAmbientDecors(scroll) {
    if (!this.ambientDecors) return;
    this.ambientDecors.forEach(decor => {
      const parent = decor.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.top < this.windowHeight && rect.bottom > 0) {
        const factor = parseFloat(decor.dataset.scrollFactor) || 0.1;
        const offset = ((this.windowHeight - rect.top) * factor).toFixed(1);
        decor.style.transform = `translateY(${offset}px)`;
      }
    });
  }

  updateStationGuidance(scroll) {
    if (!window.characterController) return;

    // Detect station near top third of viewport
    const probeY = scroll + this.windowHeight * 0.35;
    const stationMap = [
      { id: 'hero', name: 'hero', quote: "Welcome to my workshop. Scroll down to explore my builds." },
      { id: 'about', name: 'about', quote: "Station 01: Core background, B.Tech AI & 3 pillars." },
      { id: 'skills', name: 'skills', quote: "Station 02: Python, C, Android & Machine Learning stack." },
      { id: 'android', name: 'android', quote: "Station 03: DimpL audio player & LazyRow tuning." },
      { id: 'ai-hub', name: 'ai-hub', quote: "Station 04: MobileNetV2 plant disease classifier." },
      { id: 'hardware', name: 'hardware', quote: "Station 05: ESP32-C3 TemPad & DIY Pen Plotter." },
      { id: 'experiments', name: 'experiments', quote: "Station 06: Hardware prototypes & stress tests." },
      { id: 'certs', name: 'certs', quote: "Station 07: Verified technical credentials." },
      { id: 'terminal', name: 'terminal', quote: "Station 08: Interactive CLI ready for input!" }
    ];

    let current = 'hero';
    for (const item of stationMap) {
      const el = document.getElementById(item.id);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (probeY >= top && probeY < top + height) {
          current = item.name;
          break;
        }
      }
    }

    if (current !== this.lastAnnouncedStation) {
      this.lastAnnouncedStation = current;
      const found = stationMap.find(s => s.name === current);
      if (found) {
        clearTimeout(this.stationSpeechTimeout);
        this.stationSpeechTimeout = setTimeout(() => {
          if (window.characterController && window.characterController.say) {
            window.characterController.say(found.quote, 3500);
          }
        }, 200);
      }
    }
  }
}

// Instantiate on script execution
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.scrollAnimationEngine = new ScrollAnimationEngine();
  });
} else {
  window.scrollAnimationEngine = new ScrollAnimationEngine();
}
