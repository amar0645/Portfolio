/* ==========================================================================
   CAPABILITIES ACCORDION, CASE STUDY MODAL & COPY EMAIL
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     0. ABOUT — PROMINENT CAREER CARDS & CRAFT SPOTLIGHT
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-career]').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('[data-career]').forEach((c) => {
        const active = c === card;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
    });
  });

  const craftInspector = document.getElementById('craftInspector');
  const craftData = {
    saas: { kicker: 'Area of Expertise · 01', title: 'Enterprise SaaS', text: 'Simplifying complex institutional workflows across 250+ institutions and 18+ web applications.' },
    systems: { kicker: 'Area of Expertise · 02', title: 'Design Systems', text: 'Built the Embase Design System with 38 core components, 14 supporting elements, and developer handoff specs.' },
    ai: { kicker: 'AI-Native Workflow · 03', title: 'Claude Design', text: 'Embedded design-system context and structured prompting, lifting sprint throughput from 20–25 to nearly 50 tasks.' },
    mobile: { kicker: 'Mobile UX · 04', title: 'Flutter / Material Design 3', text: 'Drove the Embase Mobile Design System across Student & Mentor apps (2.9 → 4.0★, 50K → 100K+ downloads).' },
    ia: { kicker: 'Area of Expertise · 05', title: 'Information Architecture', text: 'Designed self-service configuration flows that reduced related monthly support queries by at least 50%.' },
    figma: { kicker: 'Tools & Technologies · 06', title: 'Figma & Design Tokens', text: 'Tokenized component libraries and handoff documentation adopted across 18+ applications.' }
  };

  document.querySelectorAll('[data-craft]').forEach((node) => {
    node.addEventListener('click', () => {
      const key = node.getAttribute('data-craft');
      const data = craftData[key];
      if (!data || !craftInspector) return;
      document.querySelectorAll('[data-craft]').forEach((n) => n.classList.toggle('is-active', n === node));
      craftInspector.innerHTML = `
        <span class="craft-inspector__kicker">${data.kicker}</span>
        <h3 class="craft-spotlight__title">${data.title}</h3>
        <p class="craft-spotlight__text">${data.text}</p>
      `;
    });
  });

  /* ------------------------------------------------------------------------
     1. SECTION 04 — DESIGN CAPABILITIES EXPANDABLE PANELS
     ------------------------------------------------------------------------ */
  const capTriggers = document.querySelectorAll('.capability-trigger');
  capTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.capability-item');
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (parent) {
        parent.classList.toggle('is-open', !isExpanded);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. DEDICATED CASE STUDY DETAIL MODAL / DRAWER
     ------------------------------------------------------------------------ */
  const caseStudies = {
    'project-01': {
      category: 'Enterprise SaaS / Product Design',
      title: '01 — Admissions Application Form Builder',
      summary: 'Designed a self-service, no-code admissions application form builder that enables institutions to configure application sections, fields, attachments and settings independently.',
      impact: [
        'Reduced related monthly support queries by at least 50%.',
        'Reduced support queries from 20–30 to 10 or fewer.'
      ],
      placeholders: [
        '[Placeholder: Add discovery interview notes with institutional admissions coordinators and support ticket categorization.]',
        '[Placeholder: Add user flow diagrams, conditional field logic edge cases, and before/after configuration screenshots.]'
      ]
    },
    'project-02': {
      category: 'Design Systems / Product Architecture',
      title: '02 — Embase Design System',
      summary: 'Established a scalable design system for the Embase enterprise ecosystem, including design tokens, reusable UI primitives, and developer handoff specifications.',
      impact: [
        '38 core components and 14 supporting component elements.',
        'Design tokens and developer handoff specifications.',
        'Adoption across 18+ applications with rollout underway in 6 additional applications.'
      ],
      placeholders: [
        '[Placeholder: Add Figma token architecture diagram, component governance model, and engineering handoff checklist.]',
        '[Placeholder: Add visual audit screenshots showing legacy UI vs. Embase Design System adoption.]'
      ]
    },
    'project-03': {
      category: 'AI / Product Design Innovation',
      title: '03 — AI-Native Product Design Workflow',
      summary: 'Built an AI-native design workflow using Claude Design, embedding the Embase Design System, reusable component patterns, product context and structured prompting to generate, refine and validate interactive product experiences.',
      impact: [
        'Team sprint throughput increased from 20–25 to nearly 50 tasks per two-week sprint.'
      ],
      placeholders: [
        '[Placeholder: Add anonymized structured prompt templates and Claude Design context-injection examples.]',
        '[Placeholder: Add sprint-by-sprint QA notes and team adoption guidelines for the 3 UI/UX designers coordinated.]'
      ]
    },
    'project-04': {
      category: 'Mobile UX / Flutter / Material Design 3',
      title: '04 — Mobile Product Experience',
      summary: 'Contributed to mobile experiences for Student and Mentor applications and drove the Embase Mobile Design System using Flutter foundations and Google Material Design 3 principles.',
      impact: [
        'During the period of product improvements, Google Play ratings increased from 2.9 to 4.0.',
        'Downloads grew from 50K to 100K+.'
      ],
      placeholders: [
        '[Placeholder: Add Student and Mentor key user journeys, Flutter widget mapping, and Material Design 3 token table.]',
        '[Placeholder: Add usability test findings and high-resolution mobile screen gallery.]'
      ]
    }
  };

  const caseModal = document.getElementById('caseModal');
  const caseModalBody = document.getElementById('caseModalBody');
  const caseModalCategory = document.getElementById('caseModalCategory');
  const closeCaseModalBtn = document.getElementById('closeCaseModal');
  let lastFocusedTrigger = null;

  function openCaseStudy(key, triggerEl) {
    const data = caseStudies[key];
    if (!data || !caseModal || !caseModalBody) return;
    lastFocusedTrigger = triggerEl || null;

    if (caseModalCategory) caseModalCategory.textContent = data.category;
    caseModalBody.innerHTML = `
      <h2 id="caseModalTitle" class="project-title" style="margin-bottom: var(--space-4);">${data.title}</h2>
      <p style="font-size: var(--text-lg); color: var(--text-secondary); margin-bottom: var(--space-6);">${data.summary}</p>
      <div class="project-impact-box">
        <p class="project-impact-box__label">Verified Outcomes &amp; Scope</p>
        <ul class="project-impact-list">
          ${data.impact.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <div class="case-placeholder">
        <p class="case-placeholder__tag">Case Study Deep-Dive Placeholders</p>
        <p style="margin-bottom: 0.5rem;">Detailed research artifacts and internal screens are marked below for future expansion without fabricating unverified metrics:</p>
        <ul style="display: flex; flex-direction: column; gap: 0.4rem;">
          ${data.placeholders.map((p) => `<li>${p}</li>`).join('')}
        </ul>
      </div>
    `;

    const panel = caseModal.querySelector('.case-modal__panel');
    if (panel) panel.scrollTop = 0;

    caseModal.classList.add('is-open');
    caseModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeCaseModalBtn) closeCaseModalBtn.focus({ preventScroll: true });
  }

  function closeCaseStudy() {
    if (!caseModal) return;
    caseModal.classList.remove('is-open');
    caseModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  document.querySelectorAll('.open-case-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCaseStudy(btn.getAttribute('data-case'), btn);
    });
  });

  if (closeCaseModalBtn) {
    closeCaseModalBtn.addEventListener('click', closeCaseStudy);
  }
  if (caseModal) {
    caseModal.addEventListener('click', (e) => {
      if (e.target === caseModal) closeCaseStudy();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && caseModal && caseModal.classList.contains('is-open')) {
      closeCaseStudy();
    }
  });

  /* ------------------------------------------------------------------------
     7. INLINE COPY ICONS, TOAST & DOWNLOAD RESUME BUTTON
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const originalSvg = btn.innerHTML;
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const temp = document.createElement('textarea');
          temp.value = text;
          temp.setAttribute('readonly', '');
          temp.style.position = 'absolute';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        btn.classList.add('is-copied');
        btn.innerHTML = '✓';
        showToast(`Copied ${text}`);
        setTimeout(() => {
          btn.classList.remove('is-copied');
          btn.innerHTML = originalSvg;
        }, 1800);
      } catch (_) {
        showToast(text);
      }
    });
  });

  const downloadResumeBtn = document.getElementById('downloadResumeBtn');
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', async (e) => {
      const href = downloadResumeBtn.getAttribute('href');
      if (!href || window.location.protocol === 'file:') return;

      e.preventDefault();
      try {
        const res = await fetch(href, { method: 'HEAD' });
        if (res.ok) {
          const link = document.createElement('a');
          link.href = href;
          link.download = downloadResumeBtn.getAttribute('download') || 'Amar-Valiyaveetil-Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast('Downloading resume...');
        } else {
          showToast('Add assets/Amar-Valiyaveetil-Resume.pdf to enable download');
        }
      } catch (_) {
        showToast('Add assets/Amar-Valiyaveetil-Resume.pdf to enable download');
      }
    });
  }
  /* ------------------------------------------------------------------------
     9. TESTIMONIALS CAROUSEL PAUSE / PLAY TOGGLE
     ------------------------------------------------------------------------ */
  const testimonialViewport = document.getElementById('testimonialViewport');
  const testimonialPauseBtn = document.getElementById('testimonialPauseBtn');
  if (testimonialViewport && testimonialPauseBtn) {
    testimonialPauseBtn.addEventListener('click', () => {
      const paused = testimonialViewport.classList.toggle('is-paused');
      testimonialPauseBtn.setAttribute('aria-pressed', String(paused));
      testimonialPauseBtn.textContent = paused ? 'Resume Carousel' : 'Pause Carousel';
    });
  }
})();
