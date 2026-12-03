/* Kit move for ruled, instrument-style readouts: joined segment cells, flat score rows, full-width goal tracks with a target tick,
   line-only charts, square stage bars and a dark-mode lightness flip for data colours. Generic and parameterised; every selector is scoped under S. */
(function () {
'use strict';

const num = (def, range) => ({ kind: 'number', default: def, range });
const bool = def => ({ kind: 'bool', default: def });
const txt = def => ({ kind: 'text', default: def });
const en = (d, options) => ({ kind: 'enum', default: d, options });

// Both scopes the kit can sit in; a pseudo-element suffix goes on every selector of the list.
const splitTop = sel => { const out = []; let d = 0, cur = ''; for (const ch of sel) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && d === 0) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; };
const under = (S, sel, pseudo) => splitTop(sel).map(x => x.trim()).map(x => `${S}.sb-kit ${x}${pseudo || ''}, ${S} .sb-kit ${x}${pseudo || ''}`).join(', ');

registerMove({
  id: 'ledger-readouts', libraryId: null,
  what: 'Kit: ruled readouts for app screens: body-face rows without chevrons, joined segment cells, a lead score figure, full-width goal tracks with a target tick, line-only charts, square stage bars, ink selection marks, and a dark-mode lightness flip for content colours.',
  category: 'structure', tier: 'recipe',
  params: {
    rows:      en('body', ['keep', 'body']),    // body: row titles and values in the body face, small print in the interface face
    chevrons:  bool(false),                     // show the disclosure chevron on list rows
    leadStat:  num(34, [0, 60]),                // px, size of the first stat figure (0 leaves stats alone)
    stat:      num(22, [12, 40]),               // px, size of the other stat figures
    track:     bool(true),                      // progress as a full-width hairline track, filled bar and a target tick at the end
    chart:     bool(true),                      // charts as a thin line on hairline gridlines: no area, square end mark
    square:    bool(true),                      // radius 0 on chord bars, stage bars and their keys
    join:      bool(true),                      // segment cells share their rules
    inkMarks:  bool(true),                      // selected tab icon in ink, no dots on tabs and tags
    flipDark:  bool(true),                      // dark mode: flip the lightness of chord, track and line colours that content supplies
    field:     bool(true),                      // fields: hairline underline at rest, ink outline on focus in both modes
    outlineMatch: txt(''),                      // #rrggbb: a chord segment or key whose content colour equals this is drawn as a hairline ink outline on the ground, in both modes
    sectionCaps: bool(true),                    // section labels as small tracked capitals
    capsTracking: num(0.08, [0, 0.3]),          // em, tracking of those labels
    goalType:  bool(true),                      // goal label and count in the body face
    statTitle: bool(false),                     // show the title above a stat row
    darkMap:   txt(''),                         // dark mode: explicit colour pairs for content colours, as #light=#dark joined by commas; replaces the lightness flip for the pairs listed
    darkPrimary: txt(''),                       // #rrggbb: dark-mode colour of the goal track fill and chart line (needed with darkMap)
    readingFace: bool(true),                    // button and segment labels, hero small print and goal counts in the body face; interface face only at small print
    pressMix:  num(85, [50, 100]),              // percent of ink kept in a pressed ink button's fill (the rest is the ground)
    gap:       num(32, [8, 48]),                // px, space after a stat row
  },
  css(S, p, ctx) {
    const SD = ctx.SD || `${S}[data-mode="dark"]`;
    const out = [];
    const k = (sel, pseudo) => under(S, sel, pseudo);
    const kd = sel => under(SD, sel);
    if (p.rows === 'body') {
      out.push(`${k('.sb-k-row .sb-k-title')} { font-family: var(--ab-font-b) !important; font-weight: 400 !important; font-size: var(--k-body, 17px) !important; }
${k('.sb-k-row .sb-k-trail')} { font-family: var(--ab-font-b) !important; font-weight: 600 !important; font-size: var(--k-body, 17px) !important; color: var(--ab-ink) !important; }
${k('.sb-k-row .sb-k-sub')} { font-family: var(--ab-font-ui) !important; font-size: 13px !important; line-height: 18px !important; color: var(--k-muted, var(--ab-muted)) !important; }`);
    }
    if (!p.chevrons) out.push(`${k('.sb-k-chev')} { display: none !important; }`);
    if (p.leadStat > 0) {
      out.push(`${k('.ps-stats')} { display: flex !important; align-items: baseline; gap: 8px 20px !important; flex-wrap: wrap; justify-content: flex-start !important; }
${k('.ps-stat')} { display: flex !important; flex-direction: row-reverse; justify-content: flex-end; align-items: baseline; gap: 6px; padding: 0 !important; min-width: 0; flex: 0 0 auto !important; width: auto !important; }
${k('.ps-stat .ab-label')} { font-family: var(--ab-font-b) !important; font-size: 15px !important; line-height: 1 !important; white-space: nowrap; color: var(--k-muted, var(--ab-muted)) !important; }
${k('.ps-stat .ps-stat-v')} { margin: 0 !important; font-size: ${p.stat}px !important; line-height: 1 !important; white-space: nowrap; font-weight: 600; }
${k('.ps-stat:first-child .ps-stat-v')} { font-size: ${p.leadStat}px !important; }
${k('.ps-stat:first-child .ab-label')} { font-size: 17px !important; color: var(--ab-ink) !important; }
${k('.ps-b[data-type="stats"] + .ps-b')} { margin-top: ${p.gap}px !important; }
${p.statTitle ? k('.ps-b[data-type="stats"] .sb-k-section') + ' { margin-bottom: 12px !important; }' : k('.ps-b[data-type="stats"] .sb-k-section') + ' { display: none !important; }'}`);
    }
    if (p.sectionCaps) {
      out.push(`${k('.sb-k-section .ab-label, .ps-chart-cap, .ps-chord-cap')} { font-family: var(--ab-font-ui) !important; font-size: 11px !important; line-height: 14px !important; font-weight: 600 !important; text-transform: uppercase !important; letter-spacing: ${p.capsTracking}em !important; color: var(--k-muted, var(--ab-muted)) !important; }`);
    }
    if (p.goalType) {
      out.push(`${k('.ps-progress .sb-k-slider-h span')} { font-family: var(--ab-font-b) !important; font-size: var(--k-body, 17px) !important; font-weight: 400 !important; color: var(--ab-ink) !important; }
${k('.ps-progress .sb-k-slider-h span:last-child')} { font-weight: 600 !important; }
${k('.ps-progress .sb-k-slider-h del')} { text-decoration: none !important; font-weight: 400 !important; color: var(--k-muted, var(--ab-muted)) !important; }
${k('.ps-progress .sb-k-slider-h')} { margin: 0 !important; line-height: 20px !important; }`);
    }
    if (p.track) {
      out.push(`${k('.ps-progress .sb-k-bar')} { position: relative; display: block; height: 16px; margin-top: 0px; background: none !important; border: 0 !important; overflow: visible !important; border-radius: 0 !important; }
${k('.ps-progress .sb-k-bar', '::before')} { content: ""; position: absolute; left: 0; right: 0; top: 7px; border-top: 1px solid color-mix(in srgb, var(--ab-ink) 22%, transparent); }
${k('.ps-b[data-type="progress"] + .ps-b[data-type="progress"]')} { margin-top: 22px !important; }
${k('.ps-progress .sb-k-bar > i')} { position: absolute; left: 0; top: 5px; height: 5px !important; border-radius: 0 !important; background: var(--ab-primary) !important; }
${k('.ps-progress .sb-k-bar', '::after')} { content: ""; position: absolute; right: 0; top: 1px; width: 2px; height: 14px; background: var(--ab-ink); }`);
    }
    if (p.chart) {
      out.push(`${k('.ps-chart .ps-c-area')} { display: none !important; }
${k('.ps-chart .ps-c-line')} { stroke: var(--ab-primary) !important; stroke-width: 1.5px !important; fill: none !important; }
${k('.ps-chart .ps-plot')} { background-image: linear-gradient(to bottom, color-mix(in srgb, var(--ab-ink) 16%, transparent) 1px, transparent 1px); background-size: 100% 25%; border-bottom: 1px solid var(--ab-ink); }
${k('.ps-chart .ps-dot')} { width: 6px !important; height: 6px !important; margin: -3px 0 0 -3px !important; border-radius: 0 !important; background: var(--ab-ink) !important; box-shadow: none !important; }`);
    }
    if (p.square) {
      out.push(`${k('.ps-chord-bar, .ps-chord-s, .ps-chord-i, .ps-chord-k i')} { border-radius: 0 !important; }`);
    }
    if (p.join) {
      out.push(`${k('.ps-seg .ab-seg')} { gap: 0 !important; border-bottom: 0 !important; }
${k('.ps-seg .ab-seg-btn + .ab-seg-btn')} { margin-left: -1px; }
${k('.ps-seg .ab-seg-btn[aria-pressed="true"], .ps-seg .ab-seg-btn[aria-selected="true"]')} { position: relative; z-index: 1; }`);
    }
    if (p.inkMarks) {
      out.push(`${k('.sb-tab[aria-current]::before')} { display: none !important; }
${k('.sb-tab[aria-current] > .sb-ico')} { color: var(--ab-ink) !important; }
${k('.ab-fit::before')} { display: none !important; }
${k('.sb-k-iconbtn.sb-k-iconbtn.sb-k-iconbtn:is(:active, .sb-k-pressed, .is-pressed)')} { background: var(--ab-ink) !important; color: var(--ab-canvas) !important; opacity: 1 !important; box-shadow: none !important; }
${k('.sb-k-link.sb-k-link:is(:focus-visible, .is-focus, .sb-k-focus)')} { outline: 2px solid var(--ab-ink) !important; outline-offset: 4px !important; margin: 0 8px; }
${k('.sb-k-link:is(:active, .sb-k-pressed, .is-pressed), .sb-k-textbtn.ps-link:is(:active, .sb-k-pressed, .is-pressed)')} { text-decoration-line: underline !important; text-decoration-thickness: 2px !important; text-decoration-color: var(--ab-ink) !important; box-shadow: none !important; }`);
    }
    if (p.field) {
      out.push(`${k('.sb-k-field .ab-input')} { border-radius: 0 !important; border-width: 0 0 1px 0 !important; border-style: solid !important; border-color: color-mix(in srgb, var(--ab-ink) 22%, transparent) !important; }
${k('.sb-k-field.is-focus .ab-input')} { border-bottom-color: transparent !important; border-color: transparent !important; box-shadow: none !important; outline: 2px solid var(--ab-ink); outline-offset: 4px; }`);
    }
    if (/^#[0-9a-f]{6}$/i.test(p.outlineMatch)) {
      const c = p.outlineMatch.toLowerCase();
      out.push(`${k(`.ps-chord-s[style*="background:${c}"], .ps-chord-i[style*="background:${c}"], .ps-chord-k i[style*="background:${c}"]`)} { background: transparent !important; filter: none !important; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ab-ink) 45%, transparent); color: var(--ab-ink) !important; }`);
    }
    if (p.flipDark) {
      const flip = 'filter: invert(1) hue-rotate(180deg);';
      const pairs = p.darkMap.split(',').map(x => x.trim().toLowerCase().match(/^#([0-9a-f]{6})=(#[0-9a-f]{6})$/)).filter(Boolean);
      const mapped = pairs.map(m => `${kd(`.ps-chord-s[style*="background:#${m[1]}"]:not(.is-tone), .ps-chord-i[style*="background:#${m[1]}"]:not(.is-tone), .ps-chord-k i[style*="background:#${m[1]}"]:not(.is-tone)`)} { filter: none !important; background: ${m[2]} !important; }`);
      out.push(`${kd('.ps-chord-s:not(.is-tone), .ps-chord-i:not(.is-tone), .ps-chord-k i:not(.is-tone)')} { ${flip} }`);
      out.push(...mapped);
      if (/^#[0-9a-f]{6}$/i.test(p.darkPrimary)) {
        out.push(`${kd('.ps-progress .sb-k-bar > i')} { filter: none !important; background: ${p.darkPrimary} !important; }
${kd('.ps-chart .ps-c-line')} { filter: none !important; stroke: ${p.darkPrimary} !important; }`);
      } else {
        out.push(`${kd('.ps-progress .sb-k-bar > i')} { ${flip} }
${kd('.ps-chart .ps-c-line')} { ${flip} }`);
      }
    }
    if (p.readingFace) {
      out.push(`${k('.sb-k-btn, .sb-k-btn2, .sb-k-textbtn, .sb-k-danger, .ps-seg .ab-seg-btn')} { font-family: var(--ab-font-b) !important; font-size: var(--k-body, 17px) !important; }
${k('.sb-k-btn, .sb-k-danger')} { font-weight: 600 !important; }
${k('.ps-seg .ab-seg-btn')} { font-weight: 400 !important; }
${k('.ps-seg .ab-seg-btn[aria-pressed="true"], .ps-seg .ab-seg-btn[aria-selected="true"]')} { font-weight: 600 !important; }
${k('.ps-hero-meta, .ps-meta')} { font-family: var(--ab-font-b) !important; font-weight: 400 !important; color: var(--k-muted, var(--ab-muted)) !important; }
${k('.sb-tabs .sb-tab, .sb-tabs .sb-tab span')} { font-family: var(--ab-font-ui) !important; }
${k('.sb-tab[aria-current]')} { box-shadow: none !important; }
${k('.sb-tab[aria-current] > span')} { box-shadow: inset 0 -2px 0 var(--ab-ink); padding-bottom: 3px; }`);
    }
    if (p.pressMix < 100) {
      out.push(`${k('.sb-k-btn:is(:active, .sb-k-pressed, .is-pressed)')} { background: color-mix(in srgb, var(--ab-ink) ${p.pressMix}%, var(--ab-canvas)) !important; }`);
    }
    return out.join('\n');
  },
});

})();
