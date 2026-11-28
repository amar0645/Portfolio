/* ==========================================================================
   SECTION 05 — THE AI DESIGN PLAYGROUND (SIMULATED INTERACTIVE SHOWCASE)
   ========================================================================== */

(function () {
  'use strict';

  const promptInput = document.getElementById('pgPromptInput');
  const interfaceGroup = document.getElementById('pgInterfaceGroup');
  const densityBtn = document.getElementById('pgDensityBtn');
  const tokenBtn = document.getElementById('pgTokenBtn');
  const runBtn = document.getElementById('pgRunBtn');
  const workflowBar = document.getElementById('pgWorkflowBar');
  const compareBefore = document.getElementById('compareBefore');
  const compareAfter = document.getElementById('compareAfter');
  const compareRange = document.getElementById('compareRange');
  const compareDivider = document.getElementById('compareDivider');
  const compareHandle = document.getElementById('compareHandle');

  if (!compareBefore || !compareAfter) return;

  const state = {
    type: 'form',
    density: 'comfortable',
    token: 'cobalt'
  };

  const presets = {
    form: {
      prompt: 'Generate an Embase-compliant admissions form step with attachment validation and institutional rules.',
      beforeTitle: 'Legacy Unstructured Form',
      beforeHtml: `
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.75rem;">Dense 14-field wall, unclear attachment rules, frequent support tickets.</p>
        <div style="display: grid; gap: 0.45rem; opacity: 0.75;">
          <div style="border: 1px solid #999; padding: 0.4rem; font-size: 0.75rem;">Field 01: Full Name (Required?)</div>
          <div style="border: 1px solid #999; padding: 0.4rem; font-size: 0.75rem;">Field 02: Upload Document (Max size unknown)</div>
          <div style="border: 1px solid #999; padding: 0.4rem; font-size: 0.75rem;">Submit (No inline validation)</div>
        </div>
      `,
      afterTitle: 'Embase System + AI-Native Form',
      afterHtml: (accent, pad) => `
        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Self-service sectioned builder with tokenized validation &amp; clear constraints.</p>
        <div style="display: grid; gap: ${pad};">
          <div style="border: 1px solid ${accent}; padding: 0.55rem; font-size: 0.78rem; background: var(--bg-primary);">
            <strong>Section 01 · Applicant Identity</strong> — Verified &amp; Required
          </div>
          <div style="border: 1px solid var(--border-strong); padding: 0.55rem; font-size: 0.78rem;">
            <strong>Attachment Rule:</strong> PDF only · Max 5MB · Auto-validated
          </div>
          <span style="display: inline-block; width: fit-content; padding: 0.35rem 0.75rem; background: ${accent}; color: #fff; font-size: 0.72rem; font-weight: 700;">Publish Configuration</span>
        </div>
      `
    },
    table: {
      prompt: 'Create an institutional cohort table using Embase Design System tokens with clear status hierarchy.',
      beforeTitle: 'Legacy Spreadsheet Dump',
      beforeHtml: `
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.75rem;">Low contrast, truncated labels, no scannable status hierarchy.</p>
        <div style="font-size: 0.72rem; border: 1px solid #999; padding: 0.5rem; opacity: 0.75;">
          INST_ID | STATUS | QUERIES | ACTION<br/>
          00124 | pending_rev | 28 | edit_row<br/>
          00125 | ok | 19 | edit_row
        </div>
      `,
      afterTitle: 'Embase Tokenized Data Table',
      afterHtml: (accent, pad) => `
        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Tokenized spacing, accessible contrast, and clear action affordances.</p>
        <table class="ds-mini-table" style="margin-top: 0;">
          <thead><tr><th>Institution</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td style="padding: ${pad};">St. Xavier's</td><td style="color: ${accent}; font-weight: 600;">Active</td><td>Configure →</td></tr>
            <tr><td style="padding: ${pad};">National Inst.</td><td>Review</td><td>Inspect →</td></tr>
          </tbody>
        </table>
      `
    },
    workflow: {
      prompt: 'Design an approval workflow for multi-stage institutional onboarding with clear state feedback.',
      beforeTitle: 'Fragmented Modal Chain',
      beforeHtml: `
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.75rem;">Hidden progress, dead-end states, and manual email follow-ups.</p>
        <div style="border: 1px dashed #999; padding: 0.65rem; font-size: 0.75rem; opacity: 0.75;">
          Step ? of ? — Please contact support if approval fails.
        </div>
      `,
      afterTitle: 'Structured Embase Approval Flow',
      afterHtml: (accent, pad) => `
        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Explicit state machine with contextual guidance and zero-ambiguity next steps.</p>
        <div style="display: flex; flex-direction: column; gap: ${pad};">
          <div style="padding: 0.5rem; border-left: 3px solid ${accent}; background: var(--bg-primary); font-size: 0.76rem;">
            <strong>01. Rules Verified</strong> → Ready for Institutional Sign-off
          </div>
          <div style="padding: 0.5rem; border: 1px solid var(--border-subtle); font-size: 0.76rem;">
            <strong>02. Publish Live</strong> → Auto-notifies 250+ campus admins
          </div>
        </div>
      `
    },
    mobile: {
      prompt: 'Generate a Student mobile dashboard card following Flutter & Material Design 3 foundations.',
      beforeTitle: 'Cluttered Mobile Webview',
      beforeHtml: `
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.75rem;">Desktop table squeezed onto mobile, tiny tap targets, 2.9★ UX friction.</p>
        <div style="border: 1px solid #999; padding: 0.5rem; font-size: 0.7rem; opacity: 0.75;">
          [Scroll horizontally to view schedule] · [Tap 10px link]
        </div>
      `,
      afterTitle: 'Flutter × Material Design 3 Card',
      afterHtml: (accent, pad) => `
        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Touch-friendly MD3 hierarchy designed for Student &amp; Mentor clarity.</p>
        <div style="border: 1px solid ${accent}; padding: ${pad}; border-radius: 12px; background: var(--bg-primary);">
          <span class="md3-chip">Next Class · 09:30 AM</span>
          <p style="font-weight: 700; font-size: 0.85rem; margin-top: 0.4rem;">Product Systems Lab</p>
          <p style="font-size: 0.72rem; color: var(--text-muted);">Tap to check in · 48dp touch target</p>
        </div>
      `
    }
  };

  function renderPlayground() {
    const preset = presets[state.type] || presets.form;
    const accent = state.token === 'cobalt' ? 'var(--accent)' : 'var(--text-primary)';
    const pad = state.density === 'compact' ? '0.35rem' : '0.65rem';

    compareBefore.innerHTML = `
      <span class="compare-badge compare-badge--before">Before · ${preset.beforeTitle}</span>
      ${preset.beforeHtml}
    `;

    compareAfter.innerHTML = `
      <span class="compare-badge compare-badge--after" style="background: ${accent};">After · ${preset.afterTitle}</span>
      ${preset.afterHtml(accent, pad)}
    `;
  }

  function updateSlider(val) {
    const pct = Math.min(95, Math.max(5, Number(val)));
    compareAfter.style.clipPath = `inset(0 0 0 ${pct}%)`;
    if (compareDivider) compareDivider.style.left = `${pct}%`;
    if (compareHandle) compareHandle.style.left = `${pct}%`;
  }

  if (interfaceGroup) {
    interfaceGroup.querySelectorAll('[data-pg-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.type = btn.getAttribute('data-pg-type');
        interfaceGroup.querySelectorAll('[data-pg-type]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        if (promptInput && presets[state.type]) {
          promptInput.value = presets[state.type].prompt;
        }
        renderPlayground();
      });
    });
  }

  if (densityBtn) {
    densityBtn.addEventListener('click', () => {
      state.density = state.density === 'comfortable' ? 'compact' : 'comfortable';
      densityBtn.textContent = `Density: ${state.density === 'comfortable' ? 'Comfortable' : 'Compact'}`;
      renderPlayground();
    });
  }

  if (tokenBtn) {
    tokenBtn.addEventListener('click', () => {
      state.token = state.token === 'cobalt' ? 'monochrome' : 'cobalt';
      tokenBtn.textContent = state.token === 'cobalt' ? 'Accent: Cobalt #405DE6' : 'Accent: Swiss Ink';
      renderPlayground();
    });
  }

  if (runBtn && workflowBar) {
    runBtn.addEventListener('click', () => {
      const nodes = Array.from(workflowBar.querySelectorAll('.pg-wf-node'));
      nodes.forEach((n) => n.classList.remove('is-done'));
      nodes.forEach((node, idx) => {
        setTimeout(() => {
          node.classList.add('is-done');
          if (idx === nodes.length - 1) {
            renderPlayground();
          }
        }, idx * 140);
      });
    });
  }

  if (compareRange) {
    compareRange.addEventListener('input', (e) => {
      updateSlider(e.target.value);
    });
  }

  renderPlayground();
  updateSlider(50);
})();
