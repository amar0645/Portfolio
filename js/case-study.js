/* ==========================================================================
   DEDICATED CASE STUDY PAGE CONTROLLER
   ========================================================================== */

(function () {
  'use strict';

  const root = document.getElementById('caseStudyRoot');
  if (!root) return;

  const projects = {
    'project-01': {
      num: '01',
      category: 'Enterprise SaaS / Product Design',
      title: 'Admissions Application Form Builder',
      summary: 'Designed a self-service, no-code admissions application form builder that enables institutions to configure application sections, fields, attachments and settings independently.',
      impact: [
        'Reduced related monthly support queries by at least 50%.',
        'Reduced support queries from 20–30 to 10 or fewer.'
      ],
      sections: [
        {
          index: '01',
          heading: 'Problem & Institutional Context',
          description: 'Institutions previously relied on support teams to customize admissions forms, fields, and attachment rules—creating recurring monthly support overhead. [Placeholder: Add discovery interview notes and ticket categorization details here.]',
          layout: 'single',
          images: ['assets/case-01-context.png']
        },
        {
          index: '02',
          heading: 'Architecture & No-Code Configuration',
          description: 'Structured the builder into modular application sections, field-level rules, attachment constraints, and live form previews so institutional admins can configure and publish independently. [Placeholder: Add user flows, edge-case logic, and wireframe iterations here.]',
          layout: 'double',
          images: ['assets/case-01-flow.png', 'assets/case-01-fields.png']
        },
        {
          index: '03',
          heading: 'Final Interface & Outcome',
          description: 'Shipped the self-service builder across the institutional workflow, reducing related monthly support queries from 20–30 down to 10 or fewer (at least a 50% reduction). [Placeholder: Add annotated final UI screens here.]',
          layout: 'single',
          images: ['assets/case-01-final.png']
        }
      ],
      next: { id: 'project-02', title: '02 — Embase Design System' }
    },
    'project-02': {
      num: '02',
      category: 'Design Systems / Product Architecture',
      title: 'Embase Design System',
      summary: 'Established a scalable design system for the Embase enterprise ecosystem, unifying UI primitives, design tokens, and developer handoff specifications across applications.',
      impact: [
        '38 core components & 14 supporting component elements.',
        'Design tokens and developer handoff specifications.',
        'Adoption across 18+ applications; rollout underway in 6 additional applications.'
      ],
      sections: [
        {
          index: '01',
          heading: 'Ecosystem Audit & Foundation',
          description: 'Audited inconsistencies across the Embase enterprise suite to define a unified token foundation for colour, typography, spacing, and elevation. [Placeholder: Add legacy UI audit screenshots and token taxonomy here.]',
          layout: 'single',
          images: ['assets/case-02-tokens.png']
        },
        {
          index: '02',
          heading: 'Component Library & Handoff Specs',
          description: 'Architected 38 core components and 14 supporting component elements with explicit states, responsive behavior, and developer handoff documentation. [Placeholder: Add Figma component anatomy and spec sheets here.]',
          layout: 'double',
          images: ['assets/case-02-components.png', 'assets/case-02-handoff.png']
        },
        {
          index: '03',
          heading: 'Multi-Application Adoption',
          description: 'Rolled out across 18+ applications with rollout underway in six additional applications, establishing a shared language between design and engineering. [Placeholder: Add cross-app implementation showcase here.]',
          layout: 'single',
          images: ['assets/case-02-adoption.png']
        }
      ],
      next: { id: 'project-03', title: '03 — AI-Native Product Design Workflow' }
    },
    'project-03': {
      num: '03',
      category: 'AI / Product Design Innovation',
      title: 'AI-Native Product Design Workflow',
      summary: 'Built an AI-native design workflow using Claude Design, embedding the Embase Design System, reusable component patterns, product context and structured prompting to generate, refine and validate interactive product experiences.',
      impact: [
        'Team sprint throughput increased from 20–25 to nearly 50 tasks per two-week sprint.'
      ],
      sections: [
        {
          index: '01',
          heading: 'Embedding System & Product Context',
          description: 'Instead of generic prompting, the workflow embeds Embase Design System tokens, component patterns, and product constraints directly into Claude Design context. [Placeholder: Add anonymized context-pack structure and prompt architecture here.]',
          layout: 'single',
          images: ['assets/case-03-context.png']
        },
        {
          index: '02',
          heading: 'Structured Prompting → Interactive Generation',
          description: 'Follows a repeatable 6-stage loop: Product requirements → Design-system context → Structured prompting → Interactive UI generation → Iteration → Validation. [Placeholder: Add prompt-to-UI iteration examples here.]',
          layout: 'double',
          images: ['assets/case-03-prompting.png', 'assets/case-03-iteration.png']
        },
        {
          index: '03',
          heading: 'Sprint Velocity & Team Validation',
          description: 'Adopted across the design workflow, increasing team sprint throughput from 20–25 to nearly 50 tasks per two-week sprint while preserving system consistency. [Placeholder: Add sprint validation artifacts here.]',
          layout: 'single',
          images: ['assets/case-03-validation.png']
        }
      ],
      next: { id: 'project-04', title: '04 — Mobile Product Experience' }
    },
    'project-04': {
      num: '04',
      category: 'Mobile UX / Flutter / Material Design 3',
      title: 'Mobile Product Experience',
      summary: 'Contributed to mobile experiences for Student and Mentor applications and drove the Embase Mobile Design System using Flutter foundations and Google Material Design 3 principles.',
      impact: [
        'During the period of product improvements, Google Play ratings increased from 2.9 to 4.0.',
        'Downloads grew from 50K to 100K+.'
      ],
      sections: [
        {
          index: '01',
          heading: 'Student & Mentor Mobile Foundations',
          description: 'Refined core Student and Mentor journeys around clarity, touch-friendly hierarchy, and mobile-first navigation patterns. [Placeholder: Add mobile journey maps and usability observations here.]',
          layout: 'single',
          images: ['assets/case-04-journeys.png']
        },
        {
          index: '02',
          heading: 'Flutter & Material Design 3 System',
          description: 'Drove the Embase Mobile Design System grounded in Flutter foundations and Google Material Design 3 principles for consistent cross-app delivery. [Placeholder: Add MD3 component library and Flutter widget mappings here.]',
          layout: 'double',
          images: ['assets/case-04-md3.png', 'assets/case-04-screens.png']
        },
        {
          index: '03',
          heading: 'Product Evolution & Scale',
          description: 'During the period of product improvements, Google Play ratings increased from 2.9 to 4.0 and downloads grew from 50K to 100K+. [Placeholder: Add high-resolution app screen showcase here.]',
          layout: 'single',
          images: ['assets/case-04-final.png']
        }
      ],
      next: { id: 'project-01', title: '01 — Admissions Application Form Builder' }
    }
  };

  const params = new URLSearchParams(window.location.search);
  const projectKey = params.get('project') || 'project-01';
  const project = projects[projectKey] || projects['project-01'];

  document.title = `${project.title} — Amar Valiyaveetil`;

  function renderImageSlot(src, label) {
    return `
      <div class="cs-image-slot">
        <!-- Replace with: <img src="${src}" alt="${label}" class="project-image-slot__img" /> -->
        <div class="project-image-slot__content">
          <span class="project-image-slot__badge">Image Placeholder</span>
          <p class="project-image-slot__title">${label}</p>
          <p class="project-image-slot__hint">Add <code>${src}</code></p>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <header class="cs-hero">
      <div class="cs-hero__meta">
        <span class="project-numeral">${project.num}</span>
        <span class="project-category-tag">${project.category}</span>
      </div>
      <h1 class="cs-title">${project.title}</h1>
      <p class="cs-summary">${project.summary}</p>
      <div class="project-impact-box" style="margin-bottom: var(--space-8);">
        <p class="project-impact-box__label">Verified Impact &amp; Scope</p>
        <ul class="project-impact-list">
          ${project.impact.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      ${renderImageSlot(`assets/${projectKey}-hero.png`, `${project.title} — Hero Overview`)}
    </header>

    <div class="cs-sections">
      ${project.sections.map((sec) => `
        <section class="cs-section">
          <div class="cs-section__head">
            <span class="cs-section__num">${sec.index}</span>
            <div>
              <h2 class="cs-section__title">${sec.heading}</h2>
              <p class="cs-section__desc">${sec.description}</p>
            </div>
          </div>
          <div class="cs-media-grid cs-media-grid--${sec.layout}">
            ${sec.images.map((img, i) => renderImageSlot(img, `${sec.heading} · Visual ${i + 1}`)).join('')}
          </div>
        </section>
      `).join('')}
    </div>

    <nav class="cs-next" aria-label="Next Case Study">
      <a href="index.html#work" class="btn btn--secondary">← Back to Selected Work</a>
      <a href="case-study.html?project=${project.next.id}" class="btn btn--primary">
        Next: ${project.next.title} <span class="btn__arrow" aria-hidden="true">→</span>
      </a>
    </nav>
  `;
})();
