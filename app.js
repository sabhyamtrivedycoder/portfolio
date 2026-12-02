/**
 * Sabhaym Trivedi - 3D Immersive Portfolio Engine
 * Dynamic 3D Cursor Parallax, Interactive 3D Card Tilt,
 * Physical Book Inspector & Mascot Companion Controller.
 */

(function() {
  'use strict';

  // --- Dynamic 3D Mouse Parallax Engine (desktop fine pointer only) ---
  const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  const balloon = document.querySelector('.floating-balloon');
  const cloudRight = document.querySelector('.cloud-hero-right');
  const cloudLeft = document.querySelector('.cloud-hero-left');
  const heroTitle = document.querySelector('.hero-name-sculpted');
  const speechBubble = document.querySelector('.mascot-speech-bubble');
  const butterflyScene = document.querySelector('.butterfly-3d-scene');

  let parallaxPending = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  if (canHover) window.addEventListener('mousemove', (e) => {
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    if (parallaxPending) return;
    parallaxPending = true;
    requestAnimationFrame(() => {
      parallaxPending = false;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (lastMouseX - cx) / cx;
      const dy = (lastMouseY - cy) / cy;

      if (balloon) {
        balloon.style.transform = `translate3d(${dx * -45}px, ${dy * -32}px, 0) rotateZ(${dx * 6}deg) rotateY(${dx * 8}deg)`;
      }
      if (cloudRight) {
        cloudRight.style.transform = `translate3d(${dx * -35}px, ${dy * -22}px, 0)`;
      }
      if (cloudLeft) {
        cloudLeft.style.transform = `translate3d(${dx * 30}px, ${dy * 20}px, 0)`;
      }
      if (heroTitle) {
        heroTitle.style.transform = `perspective(1000px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateZ(30px)`;
      }
      if (speechBubble) {
        speechBubble.style.transform = `translate3d(${dx * 16}px, ${dy * 10}px, 0)`;
      }
      if (butterflyScene) {
        butterflyScene.style.transform = `perspective(900px) rotateY(${dx * 12}deg) rotateX(${-dy * 8}deg) translateZ(${Math.abs(dx) * 25}px)`;
      }
    });
  }, { passive: true });

  // --- Interactive 3D Card Tilt ---
  function apply3DTilt(element, maxAngle = 12) {
    let tiltPending = false;
    let mx = 0;
    let my = 0;
    element.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (tiltPending) return;
      tiltPending = true;
      requestAnimationFrame(() => {
        tiltPending = false;
        const rect = element.getBoundingClientRect();
        const xPct = ((mx - rect.left) / rect.width - 0.5) * 2;
        const yPct = ((my - rect.top) / rect.height - 0.5) * 2;
        element.style.transform = `perspective(800px) rotateY(${xPct * maxAngle}deg) rotateX(${-yPct * maxAngle}deg) scale3d(1.03, 1.03, 1.03)`;
      });
    }, { passive: true });

    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
    });
  }

  function initBelowFoldTilt() {
    if (canHover) {
      document.querySelectorAll('.pocket-console-chassis').forEach(el => apply3DTilt(el, 8));
      document.querySelectorAll('.polaroid-frame').forEach(el => apply3DTilt(el, 14));
      document.querySelectorAll('.chronometer-hero-card').forEach(el => apply3DTilt(el, 5));
      document.querySelectorAll('.hub-3d-card').forEach(el => apply3DTilt(el, 10));
    }
    document.querySelectorAll('.cert-plaque-3d').forEach(el => bind3DInteractiveFlipTilt(el, 10, true));
    document.querySelectorAll('.medallion-coin-3d').forEach(el => bind3DInteractiveFlipTilt(el, 16, false));
  }
  if ('requestIdleCallback' in window) {
    requestIdleCallback(initBelowFoldTilt, { timeout: 1200 });
  } else {
    setTimeout(initBelowFoldTilt, 50);
  }

  // --- 3D World Clock & Tech Hub Time Engine ---
  const HUBS = [
    {
      id: 'india',
      tz: 'Asia/Kolkata',
      digitalEl: 'digital-india-time',
      dateEl: 'digital-india-date',
      hands: { hour: 'hand-india-hour', minute: 'hand-india-minute', second: 'hand-india-second' }
    },
    {
      id: 'sf',
      tz: 'America/Los_Angeles',
      digitalEl: 'digital-sf-time',
      subEl: 'digital-sf-sub',
      hands: { hour: 'hand-sf-hour', minute: 'hand-sf-minute', second: 'hand-sf-second' }
    },
    {
      id: 'nyc',
      tz: 'America/New_York',
      digitalEl: 'digital-nyc-time',
      subEl: 'digital-nyc-sub',
      hands: { hour: 'hand-nyc-hour', minute: 'hand-nyc-minute', second: 'hand-nyc-second' }
    },
    {
      id: 'london',
      tz: 'Europe/London',
      digitalEl: 'digital-london-time',
      subEl: 'digital-london-sub',
      hands: { hour: 'hand-london-hour', minute: 'hand-london-minute', second: 'hand-london-second' }
    },
    {
      id: 'tokyo',
      tz: 'Asia/Tokyo',
      digitalEl: 'digital-tokyo-time',
      subEl: 'digital-tokyo-sub',
      hands: { hour: 'hand-tokyo-hour', minute: 'hand-tokyo-minute', second: 'hand-tokyo-second' }
    },
    {
      id: 'sg',
      tz: 'Asia/Singapore',
      digitalEl: 'digital-sg-time',
      subEl: 'digital-sg-sub',
      hands: { hour: 'hand-sg-hour', minute: 'hand-sg-minute', second: 'hand-sg-second' }
    }
  ];

  let clockFormattersReady = false;
  function ensureClockFormatters() {
    if (clockFormattersReady) return;
    clockFormattersReady = true;
    HUBS.forEach(hub => {
      try {
        hub._timeFmt = new Intl.DateTimeFormat('en-US', {
          timeZone: hub.tz,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        if (hub.dateEl) {
          hub._dateFmt = new Intl.DateTimeFormat('en-US', {
            timeZone: hub.tz,
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          });
        }
      } catch (_) {}
    });
  }

  function updateClocks() {
    ensureClockFormatters();
    const now = new Date();

    HUBS.forEach(hub => {
      try {
        if (!hub._timeFmt) return;
        const parts = hub._timeFmt.formatToParts(now);
        let h = 0, m = 0, s = 0;
        parts.forEach(p => {
          if (p.type === 'hour') h = parseInt(p.value, 10);
          if (p.type === 'minute') m = parseInt(p.value, 10);
          if (p.type === 'second') s = parseInt(p.value, 10);
        });

        const secDeg = s * 6;
        const minDeg = m * 6 + s * 0.1;
        const hrDeg = (h % 12) * 30 + m * 0.5;

        const handSec = document.getElementById(hub.hands.second);
        const handMin = document.getElementById(hub.hands.minute);
        const handHr = document.getElementById(hub.hands.hour);

        if (handSec) handSec.style.transform = `rotate(${secDeg}deg)`;
        if (handMin) handMin.style.transform = `rotate(${minDeg}deg)`;
        if (handHr) handHr.style.transform = `rotate(${hrDeg}deg)`;

        const digEl = document.getElementById(hub.digitalEl);
        if (digEl) {
          const pad = n => String(n).padStart(2, '0');
          digEl.textContent = hub.id === 'india'
            ? `${pad(h)}:${pad(m)}:${pad(s)}`
            : `${pad(h)}:${pad(m)}`;
        }

        if (hub.dateEl && hub._dateFmt) {
          const dateEl = document.getElementById(hub.dateEl);
          if (dateEl) {
            dateEl.textContent = hub._dateFmt.format(now);
          }
        }
      } catch (e) {
        console.warn(`Timezone update failed for ${hub.id}:`, e);
      }
    });
  }

  // --- Interactive 3D Focus Chronometer (Stopwatch) ---
  let swStartTime = 0;
  let swElapsedTime = 0;
  let swRunning = false;
  let swRafId = null;

  const swHoursEl = document.getElementById('sw-hours');
  const swMinutesEl = document.getElementById('sw-minutes');
  const swSecondsEl = document.getElementById('sw-seconds');
  const swFractionEl = document.getElementById('sw-fraction');
  const swToggleBtn = document.getElementById('btn-sw-toggle');
  const swResetBtn = document.getElementById('btn-sw-reset');

  function renderStopwatch() {
    const totalMs = swRunning ? (swElapsedTime + (performance.now() - swStartTime)) : swElapsedTime;

    const totalSeconds = Math.floor(totalMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const fraction = Math.floor((totalMs % 1000) / 10);

    const pad = n => String(n).padStart(2, '0');

    if (swHoursEl) swHoursEl.textContent = pad(hours);
    if (swMinutesEl) swMinutesEl.textContent = pad(minutes);
    if (swSecondsEl) swSecondsEl.textContent = pad(seconds);
    if (swFractionEl) swFractionEl.textContent = pad(fraction);

    if (swRunning) {
      swRafId = requestAnimationFrame(renderStopwatch);
    }
  }

  if (swToggleBtn) {
    swToggleBtn.addEventListener('click', () => {
      if (!swRunning) {
        swRunning = true;
        swStartTime = performance.now();
        swToggleBtn.textContent = 'Pause Focus';
        swToggleBtn.classList.add('active');
        swRafId = requestAnimationFrame(renderStopwatch);
      } else {
        swRunning = false;
        swElapsedTime += (performance.now() - swStartTime);
        swToggleBtn.textContent = 'Resume Focus';
        swToggleBtn.classList.remove('active');
        if (swRafId) cancelAnimationFrame(swRafId);
      }
    });
  }

  if (swResetBtn) {
    swResetBtn.addEventListener('click', () => {
      swRunning = false;
      swStartTime = 0;
      swElapsedTime = 0;
      if (swRafId) cancelAnimationFrame(swRafId);
      if (swToggleBtn) {
        swToggleBtn.textContent = 'Start Focus';
        swToggleBtn.classList.remove('active');
      }
      renderStopwatch();
    });
  }

  // Start World Clocks ONLY when #chronometer section is near viewport (avoids TBT & style recalc at hero)
  const chronoEl = document.getElementById('chronometer');
  let clockTimer = null;
  function startClocks() {
    if (clockTimer) return;
    updateClocks();
    clockTimer = setInterval(updateClocks, 1000);
  }
  function stopClocks() {
    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
  }
  if (chronoEl && 'IntersectionObserver' in window) {
    const chronoObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) startClocks();
      else stopClocks();
    }, { rootMargin: '200px 0px' });
    chronoObs.observe(chronoEl);
  } else {
    setTimeout(startClocks, 800);
  }

  // --- Crystal Glass Navigation Menu Open/Close Toggle ---
  const navFloatingCard = document.getElementById('nav-floating-card');
  const navToggleTrigger = document.getElementById('nav-toggle-trigger');
  const navBrandHeader = document.querySelector('.nav-brand-header');

  function toggleNavMenu(e) {
    if (!navFloatingCard) return;
    if (e) e.stopPropagation();
    const isCurrentlyCollapsed = navFloatingCard.classList.contains('collapsed');

    if (isCurrentlyCollapsed) {
      navFloatingCard.classList.remove('collapsed');
      if (navToggleTrigger) {
        navToggleTrigger.setAttribute('aria-expanded', 'true');
        navToggleTrigger.setAttribute('title', 'Collapse Menu');
      }
    } else {
      navFloatingCard.classList.add('collapsed');
      if (navToggleTrigger) {
        navToggleTrigger.setAttribute('aria-expanded', 'false');
        navToggleTrigger.setAttribute('title', 'Expand Menu');
      }
    }
  }

  if (navToggleTrigger) {
    navToggleTrigger.addEventListener('click', toggleNavMenu);
  }

  // Allow clicking header pill when collapsed to expand
  if (navBrandHeader) {
    navBrandHeader.addEventListener('click', (e) => {
      if (navFloatingCard && navFloatingCard.classList.contains('collapsed')) {
        toggleNavMenu(e);
      }
    });
  }

  // --- 3 Books Matrix ---
  const bookData = {
    'steve-jobs': {
      title: 'Steve Jobs',
      author: 'WALTER ISAACSON',
      insight: 'The intersection of technology and the liberal arts. Relentless focus on end-to-end integration of hardware, software, and pure aesthetic simplicity.'
    },
    'zero-to-one': {
      title: 'Zero to One: Notes on Startups',
      author: 'PETER THIEL WITH BLAKE MASTERS',
      insight: 'Creating things that have never existed before (0 to 1) rather than copying existing models (1 to n). The core catalyst behind Spark2Ship and my software engineering ventures.'
    },
    'build-dont-talk': {
      title: "Build, Don't Talk",
      author: 'RAJ SHAMANI',
      insight: 'Speed of execution over endless deliberation. Raw building, authentic communication, and learning by putting working software into production.'
    }
  };

  window.openBook = function(key) {
    const data = bookData[key];
    if (!data) return;

    const modal = document.getElementById('book-detail-modal');
    const authorEl = document.getElementById('modal-book-author');
    const titleEl = document.getElementById('modal-book-title');
    const insightEl = document.getElementById('modal-book-insight');

    if (modal && authorEl && titleEl && insightEl) {
      authorEl.textContent = data.author;
      titleEl.textContent = data.title;
      insightEl.textContent = data.insight;
      modal.style.display = 'flex';
    }
  };

  window.closeBook = function() {
    const modal = document.getElementById('book-detail-modal');
    if (modal) modal.style.display = 'none';
  };

  // --- 3D Certifications & Holographic Medallions Engine ---
  const certLightboxData = {
    'claude-code-101': {
      issuer: 'ANTHROPIC • CLAUDE ACADEMY',
      title: 'Claude Code 101',
      img: 'assets/certs/claude-code-101.webp',
      verifyUrl: 'https://academy.claude.com/verify/b74bb344e65de257a26c3b2678a46d25'
    },
    'claude-ai-fluency': {
      issuer: 'ANTHROPIC • CLAUDE ACADEMY',
      title: 'AI Fluency for students',
      img: 'assets/certs/claude-ai-fluency.webp',
      verifyUrl: 'https://academy.claude.com/verify/121f7e3fd0f1aebb1b0cbfa7b2e16c1f'
    },
    'claude-ai-fluency-builders': {
      issuer: 'ANTHROPIC • CLAUDE ACADEMY',
      title: 'AI Fluency for builders',
      img: 'assets/certs/claude-ai-fluency-builders.webp',
      verifyUrl: 'https://academy.claude.com/verify/8b032450790aba4b2610db91048a6502'
    },
    'claude-code-in-action': {
      issuer: 'ANTHROPIC • CLAUDE ACADEMY',
      title: 'Claude Code in action',
      img: 'assets/certs/claude-code-in-action.webp',
      verifyUrl: 'https://academy.claude.com/verify/8e47045c30198a509eda813bd9966661'
    }
  };

  window.openCertLightbox = function(key) {
    const data = certLightboxData[key];
    if (!data) return;
    const modal = document.getElementById('cert-lightbox-modal');
    const imgEl = document.getElementById('lightbox-cert-img');
    const issuerEl = document.getElementById('lightbox-cert-issuer');
    const titleEl = document.getElementById('lightbox-cert-title');
    const linkEl = document.getElementById('lightbox-verify-link');

    if (modal && imgEl && issuerEl && titleEl && linkEl) {
      imgEl.src = data.img;
      imgEl.alt = data.title;
      issuerEl.textContent = data.issuer;
      titleEl.textContent = data.title;
      linkEl.href = data.verifyUrl;
      modal.style.display = 'flex';
    }
  };

  window.closeCertLightbox = function() {
    const modal = document.getElementById('cert-lightbox-modal');
    if (modal) modal.style.display = 'none';
  };

  function bind3DInteractiveFlipTilt(el, maxTilt, trackGlare) {
    if (!el) return;

    const toggleFlip = () => {
      el.classList.toggle('is-flipped');
      const baseRotY = el.classList.contains('is-flipped') ? 180 : 0;
      el.style.transition = 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = `rotateY(${baseRotY}deg)`;
    };

    el.addEventListener('click', toggleFlip);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });

    if (canHover) {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const xPct = (e.clientX - rect.left) / rect.width;
        const yPct = (e.clientY - rect.top) / rect.height;
        const tiltY = (xPct - 0.5) * 2 * maxTilt;
        const tiltX = -(yPct - 0.5) * 2 * maxTilt;
        const baseRotY = el.classList.contains('is-flipped') ? 180 : 0;

        el.style.transition = 'transform 0.12s ease-out';
        el.style.transform = `rotateY(${baseRotY + tiltY}deg) rotateX(${tiltX}deg) scale3d(1.03, 1.03, 1.03)`;

        if (trackGlare) {
          const glareEl = el.querySelector('.plaque-glare');
          if (glareEl) {
            glareEl.style.setProperty('--glare-x', `${(xPct * 100).toFixed(1)}%`);
            glareEl.style.setProperty('--glare-y', `${(yPct * 100).toFixed(1)}%`);
            glareEl.style.setProperty('--glare-opacity', '1');
          }
        }
      }, { passive: true });

      el.addEventListener('mouseleave', () => {
        const baseRotY = el.classList.contains('is-flipped') ? 180 : 0;
        el.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = `rotateY(${baseRotY}deg)`;

        if (trackGlare) {
          const glareEl = el.querySelector('.plaque-glare');
          if (glareEl) glareEl.style.setProperty('--glare-opacity', '0');
        }
      }, { passive: true });
    }
  }

  // Helper for mascot emotion buttons
  window.triggerEmotion = function(emotion) {
    if (typeof window.triggerMascotEmotion === 'function') {
      window.triggerMascotEmotion(emotion);
    }
  };

  // Defer #whoami and #works images until first scroll/navigation so initial mobile load stays lightweight
  function initLazyImages() {
    let hydrated = false;
    const hydrateAll = () => {
      if (hydrated) return;
      hydrated = true;
      document.querySelectorAll('img[data-src]').forEach((img) => {
        if (img.dataset.src) {
          img.removeAttribute('loading');
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
      });
    };
    if (window.location.hash) {
      hydrateAll();
      return;
    }
    requestAnimationFrame(() => {
      if (window.scrollY > 20) hydrateAll();
    });
    const opts = { passive: true, once: true };
    window.addEventListener('scroll', hydrateAll, opts);
    window.addEventListener('wheel', hydrateAll, opts);
    window.addEventListener('touchstart', hydrateAll, opts);
    window.addEventListener('hashchange', hydrateAll, opts);
    document.querySelectorAll('.nav-links-collapsible a').forEach((a) => {
      a.addEventListener('click', hydrateAll, opts);
    });
  }

  // Initialize Mascot with enhanced size
  function bootMascot() {
    initLazyImages();
    if (typeof window.createSabhyamMascot === 'function') {
      window.createSabhyamMascot('sabhyam-mascot-hero', {
        size: 210,
        directions: 'assets/mascots/sabhyam-directions.webp?v=4.5',
        reactions: 'assets/mascots/sabhyam-reactions.webp?v=4.4'
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMascot);
  } else {
    bootMascot();
  }

})();
