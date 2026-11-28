/* ==========================================================================
   CORE INTERACTIONS: Theme, Cursor, Magnetic CTAs, Nav, Counters, Smooth Scroll
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. DARK / LIGHT MODE TOGGLE */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀' : '◐';
    try { localStorage.setItem('amar-portfolio-theme', theme); } catch (_) {}
  }

  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('amar-portfolio-theme') || 'light'; } catch (_) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* 2. CUSTOM ANIMATED CURSOR */
  const cursorEl = document.getElementById('customCursor');
  const cursorTextEl = document.getElementById('customCursorText');

  if (cursorEl && isFinePointer && !prefersReducedMotion) {
    document.body.classList.add('has-custom-cursor');
    let mouseX = -100, mouseY = -100, curX = -100, curY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorEl.classList.add('is-visible');
    }, { passive: true });

    document.addEventListener('mouseleave', () => cursorEl.classList.remove('is-visible'));

    function animateCursor() {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      cursorEl.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    const interactiveSelector = 'a, button, input, textarea, [role="button"]';
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest(interactiveSelector);
      if (!target) return;
      const label = target.getAttribute('data-cursor-label');
      if (label && cursorTextEl) {
        cursorTextEl.textContent = label;
        cursorEl.classList.add('is-label');
        cursorEl.classList.remove('is-hovering');
      } else {
        cursorEl.classList.add('is-hovering');
        cursorEl.classList.remove('is-label');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) cursorEl.classList.remove('is-hovering', 'is-label');
    });
  }

  /* 3. MAGNETIC CTA BUTTONS */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* 4. HERO MOUSE-FOLLOWING VISUAL ELEMENT */
  const heroSection = document.getElementById('hero');
  const heroOrb = document.getElementById('heroMouseOrb');
  if (heroSection && heroOrb && isFinePointer && !prefersReducedMotion) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      heroOrb.style.left = `${e.clientX - rect.left}px`;
      heroOrb.style.top = `${e.clientY - rect.top}px`;
    }, { passive: true });
  }

  /* 5. ANIMATED NAVIGATION INDICATOR */
  const desktopNav = document.getElementById('desktopNav');
  const navIndicator = document.getElementById('navIndicator');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function updateNavIndicator(activeLink) {
    if (!navIndicator || !desktopNav || !activeLink) return;
    const navRect = desktopNav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - navRect.left}px)`;
  }

  if (navLinks.length > 0) {
    const trackedSections = navLinks
      .map((link) => ({ link, section: document.getElementById(link.getAttribute('href').replace('#', '')) }))
      .filter((t) => t.section);

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('is-active'));
            const match = trackedSections.find((t) => t.section === entry.target);
            if (match) {
              match.link.classList.add('is-active');
              updateNavIndicator(match.link);
            }
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );
    trackedSections.forEach((t) => navObserver.observe(t.section));
    window.addEventListener('resize', () => {
      const current = document.querySelector('.nav-link.is-active');
      if (current) updateNavIndicator(current);
    });
  }

  /* 6. MOBILE NAVIGATION DRAWER */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  function toggleMobileNav(forceState) {
    if (!mobileMenuBtn || !mobileNav) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : mobileMenuBtn.getAttribute('aria-expanded') !== 'true';
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    mobileNav.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileNav());
    mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => toggleMobileNav(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) toggleMobileNav(false);
    });
  }

  /* 7. SCROLL REVEALS */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* 8. AUTO-COUNTING METRICS */
  const metricsStrip = document.getElementById('metricsStrip');
  const counterEls = document.querySelectorAll('[data-count]');
  let countersAnimated = false;

  if (!prefersReducedMotion) {
    counterEls.forEach((el) => { el.textContent = `0${el.getAttribute('data-suffix') || ''}`; });
  }

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    counterEls.forEach((el, idx) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReducedMotion || isNaN(target)) { el.textContent = `${target}${suffix}`; return; }
      const duration = 1600;
      const startTime = performance.now() + idx * 90;
      function tick(now) {
        if (now < startTime) { requestAnimationFrame(tick); return; }
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = `${Math.round(eased * target)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = `${target}${suffix}`;
      }
      requestAnimationFrame(tick);
    });
  }

  if (metricsStrip) {
    const rect = metricsStrip.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) setTimeout(animateCounters, 180);
    else {
      const mo = new IntersectionObserver((e) => { if (e[0].isIntersecting) { animateCounters(); mo.disconnect(); } }, { threshold: 0.1 });
      mo.observe(metricsStrip);
    }
  }

  /* 9. INERTIAL SMOOTH SCROLL, PARALLAX, PROGRESS & BACK TO TOP */
  const scrollProgressEl = document.getElementById('scrollProgress');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const caseModalEl = document.getElementById('caseModal');

  let currentScroll = window.scrollY;
  let targetScroll = window.scrollY;
  let isSmoothScrolling = false;
  function maxScrollY() { return Math.max(0, document.documentElement.scrollHeight - window.innerHeight); }

  function smoothScrollTo(y) {
    if (prefersReducedMotion) { window.scrollTo(0, y); return; }
    targetScroll = Math.max(0, Math.min(maxScrollY(), y));
    if (!isSmoothScrolling) {
      currentScroll = window.scrollY;
      isSmoothScrolling = true;
      requestAnimationFrame(stepSmoothScroll);
    }
  }

  function stepSmoothScroll() {
    const diff = targetScroll - currentScroll;
    if (Math.abs(diff) < 0.6) {
      window.scrollTo({ top: targetScroll, behavior: 'instant' });
      currentScroll = targetScroll;
      isSmoothScrolling = false;
      return;
    }
    currentScroll += diff * 0.11;
    window.scrollTo({ top: currentScroll, behavior: 'instant' });
    requestAnimationFrame(stepSmoothScroll);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const targetEl = document.querySelector(id);
      if (!targetEl) return;
      e.preventDefault();
      smoothScrollTo(Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 76));
    });
  });

  if (isFinePointer && !prefersReducedMotion) {
    window.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;
      if (caseModalEl && caseModalEl.classList.contains('is-open')) return;
      if (mobileNav && mobileNav.classList.contains('is-open')) return;
      if (e.target.closest('textarea, select')) return;
      e.preventDefault();
      if (!isSmoothScrolling) {
        currentScroll = window.scrollY;
        targetScroll = window.scrollY;
        isSmoothScrolling = true;
        requestAnimationFrame(stepSmoothScroll);
      }
      targetScroll = Math.max(0, Math.min(maxScrollY(), targetScroll + e.deltaY));
    }, { passive: false });
    window.addEventListener('scroll', () => {
      if (!isSmoothScrolling) { currentScroll = window.scrollY; targetScroll = window.scrollY; }
    }, { passive: true });
  }

  let scrollTicking = false;
  function updateScrollVisuals() {
    scrollTicking = false;
    const maxY = maxScrollY();
    if (scrollProgressEl) scrollProgressEl.style.transform = `scaleX(${maxY > 0 ? Math.min(1, Math.max(0, window.scrollY / maxY)) : 0})`;
    if (!prefersReducedMotion && parallaxEls.length > 0) {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
        const rect = el.getBoundingClientRect();
        const shift = Math.max(-36, Math.min(36, -(rect.top + rect.height / 2 - vh / 2) * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    }
  }
  window.addEventListener('scroll', () => { if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(updateScrollVisuals); } }, { passive: true });
  updateScrollVisuals();

  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) backToTopBtn.addEventListener('click', () => smoothScrollTo(0));
})();
