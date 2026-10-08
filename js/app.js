/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — ISOMETRIC WHITE APP CONTROLLER
   Scroll Progress, Scroll-Reveal Animations, ScrollSpy & Event Routing
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  console.log("[INIT] Rakesh Koppula Isometric White Workshop Loaded.");

  // 1. Initialize Simulators on Load
  if (window.simulatorsManager) {
    window.simulatorsManager.renderEPaper();
    window.simulatorsManager.initCncPlotter();
    window.simulatorsManager.initDimplPlayer();
  }

  // 2. Scroll Progress Bar & ScrollSpy
  const progressBar = document.getElementById('scrollProgressBar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const handleScroll = () => {
    // Progress Bar
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / (docHeight || 1)) * 100;
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    // ScrollSpy active link detection
    let currentSectionId = '';
    const scrollPosition = scrollTop + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Scroll Reveal Animations with IntersectionObserver
  const revealElements = document.querySelectorAll('.scroll-reveal');
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.12
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Once animated, we don't need to observe again
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // 4. Audio Toggles
  const sfxBtn = document.getElementById('sfxToggleBtn');
  const bgmBtn = document.getElementById('bgmToggleBtn');
  const bgmPulse = document.getElementById('bgmPulse');
  const bgmText = document.getElementById('bgmText');

  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      const enabled = window.soundEngine.toggleSfx();
      sfxBtn.style.opacity = enabled ? '1' : '0.4';
      if (window.soundEngine) window.soundEngine.playClick();
    });
  }

  if (bgmBtn) {
    bgmBtn.addEventListener('click', () => {
      const isPlaying = window.soundEngine.toggleBgm();
      if (bgmPulse) bgmPulse.style.display = isPlaying ? 'inline-block' : 'none';
      if (bgmText) bgmText.innerText = isPlaying ? 'Lo-Fi (On)' : 'Lo-Fi';
    });
  }

  // 5. Play sound on primary navigation clicks
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', () => {
      if (window.soundEngine) window.soundEngine.playClick();
    });
  });
});
