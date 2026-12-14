import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

// Use Playwright installed in the sibling web-app workspace so risev-docs stays lean.
const webAppPkg = path.resolve(process.cwd(), '..', 'web-app', 'package.json');
const require = createRequire(fs.existsSync(webAppPkg) ? webAppPkg : path.join(process.cwd(), 'package.json'));
const { chromium } = require('@playwright/test');

// Auto-discover every playbook registered in lib/playbooks/index.ts so this
// script stays in lockstep with the app registry without Node ESM extension issues.
const indexSrc = fs.readFileSync(path.resolve(process.cwd(), 'lib', 'playbooks', 'index.ts'), 'utf8');
const PLAYBOOKS = [];
for (const match of indexSrc.matchAll(/import\s*\{\s*(\w+)\s*\}\s*from\s*'\.\/([^']+)'/g)) {
  const [, exportName, moduleName] = match;
  if (moduleName === 'types') continue;
  const mod = await import(`../lib/playbooks/${moduleName}.ts`);
  if (!mod[exportName]) {
    throw new Error(`Playbook export "${exportName}" not found in lib/playbooks/${moduleName}.ts`);
  }
  PLAYBOOKS.push(mod[exportName]);
}
if (PLAYBOOKS.length === 0) {
  throw new Error('No playbooks discovered from lib/playbooks/index.ts');
}

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const PDF_DIR = path.join(PUBLIC_DIR, 'pdfs');
fs.mkdirSync(PDF_DIR, { recursive: true });

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function imgDataUri(relPublicPath) {
  const full = path.join(PUBLIC_DIR, relPublicPath.replace(/^\//, ''));
  if (!fs.existsSync(full)) {
    throw new Error(`Missing playbook image: ${relPublicPath} (resolved ${full})`);
  }
  const buf = fs.readFileSync(full);
  const rawExt = path.extname(full).toLowerCase();
  const mime =
    rawExt === '.jpg' || rawExt === '.jpeg'
      ? 'image/jpeg'
      : rawExt === '.webp'
        ? 'image/webp'
        : 'image/png';
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function renderPlaybookHtml(pb, locale) {
  const t = (en, ms) => (locale === 'ms' ? ms : en);
  const wordmarkHtml = `<span style="font-size:20px;font-weight:800;letter-spacing:-0.04em;color:#050505;">risev</span>`;

  const stepsHtml = pb.steps
    .map((step) => {
      const figs = step.figures || [];
      const hasSinglePortrait = figs.length === 1 && !figs[0].wide;
      const hasSingleWide = figs.length === 1 && Boolean(figs[0].wide);
      const hasDual = figs.length >= 2;

      const instructionsHtml = step.instructions[locale]
        .map(
          (line, idx) => `
          <div class="inst-row">
            <div class="inst-num">${idx + 1}</div>
            <div class="inst-text">${esc(line)}</div>
          </div>`
        )
        .join('');

      const notesHtml = (step.notes?.[locale] || [])
        .map(
          (n) => `<div class="note-line"><strong>${esc(n.lead)}</strong> ${esc(n.text)}</div>`
        )
        .join('');

      const optionsHtml = step.optionCards?.length
        ? `<div class="opt-grid" style="grid-template-columns: repeat(${Math.min(3, step.optionCards.length)}, 1fr);">${step.optionCards
            .map(
              (c) => `
            <div class="opt-card ${c.popular ? 'opt-popular' : ''}">
              <div class="opt-top">
                <span class="opt-badge">${esc(c.badge[locale])}</span>
                ${c.popular ? `<span class="pop-tag">POPULAR</span>` : ''}
              </div>
              <div class="opt-title">${esc(c.title[locale])}</div>
              <div class="opt-lead">${esc(c.lead[locale])}</div>
              <div class="opt-body">${esc(c.body[locale])}</div>
              <div class="opt-ex">${esc(c.example[locale])}</div>
            </div>`
            )
            .join('')}</div>`
        : '';

      const tableHtml = step.table
        ? `<div class="tbl-wrap">
            ${step.table.title ? `<div class="tbl-title">${esc(step.table.title[locale])}</div>` : ''}
            ${step.table.subtitle ? `<div class="tbl-sub">${esc(step.table.subtitle[locale])}</div>` : ''}
            <table>
              <thead><tr>${step.table.headers[locale]
                .map((h, i) => `<th style="text-align:${step.table.textColumns || i === 0 ? 'left' : 'right'}">${esc(h)}</th>`)
                .join('')}</tr></thead>
              <tbody>${step.table.rows[locale]
                .map(
                  (r) => `<tr class="${r.boldRow ? 'bold-row' : ''}">${r.cells
                    .map((cell, ci) => {
                      const isLast = ci === r.cells.length - 1;
                      const inner =
                        r.highlightLast && isLast
                          ? `<span class="hl-pill">${esc(cell)}</span>`
                          : esc(cell);
                      const weight = step.table.textColumns
                        ? r.boldRow || ci === 0
                          ? '700'
                          : '400'
                        : r.boldRow || isLast
                          ? '700'
                          : '400';
                      return `<td style="text-align:${step.table.textColumns || ci === 0 ? 'left' : 'right'};vertical-align:top;font-weight:${weight}">${inner}</td>`;
                    })
                    .join('')}</tr>`
                )
                .join('')}</tbody>
            </table>
          </div>`
        : '';

      const settlementHtml = step.settlement
        ? `<div class="settle-box">
            <div class="settle-head">
              <div>
                <div class="settle-title">${esc(step.settlement.title[locale])}</div>
                <div class="settle-sub">${esc(step.settlement.subtitle[locale])}</div>
              </div>
              <span class="settle-badge">${esc(
                typeof step.settlement.monthBadge === 'string'
                  ? step.settlement.monthBadge
                  : step.settlement.monthBadge[locale]
              )}</span>
            </div>
            <div class="settle-body">
              ${step.settlement.rows[locale]
                .map(
                  (r) => `<div class="settle-row">
                    <span>${esc(r.label)}</span>
                    <span style="font-weight:800;color:${r.negative ? '#DC2626' : '#050505'}">${esc(r.amount)}</span>
                  </div>`
                )
                .join('')}
              <div class="settle-total">
                <span>${esc(step.settlement.totalLabel[locale])}</span>
                <span class="hl-pill" style="font-size:12px;padding:3px 9px;">${esc(step.settlement.totalAmount)}</span>
              </div>
            </div>
          </div>`
        : '';

      const calloutHtml = step.callout
        ? `<div class="callout ${step.callout.kind === 'warning' ? 'callout-warn' : ''}">
            <strong>${esc(step.callout.title[locale])}</strong> — ${esc(step.callout.body[locale])}
          </div>`
        : '';

      const renderFig = (fig) => {
        const uri = imgDataUri(fig.src[locale]);
        return `<div class="fig-box${fig.wide ? ' fig-box-wide' : ''}">
          ${uri ? `<div class="fig-frame"><img src="${uri}" alt="${esc(fig.alt[locale])}" /></div>` : ''}
          <div class="fig-cap"><strong>${t('FIGURE', 'RAJAH')} ${esc(fig.figureNo)}</strong> ${esc(fig.caption[locale])}</div>
        </div>`;
      };

      return `
      <section class="step-section">
        <div class="step-bar">
          <span class="step-pill">${t('STEP', 'LANGKAH')} ${esc(step.number)}</span>
          <span class="step-title">${esc(step.title[locale])}</span>
          <span class="step-dur">${esc(step.duration[locale])}</span>
        </div>
        ${
          step.path
            ? `<div class="path-bar"><span class="path-lbl">${t('PATH', 'LALUAN')}</span><span class="path-val">${esc(step.path[locale])}</span></div>`
            : ''
        }
        ${step.intro ? `<p class="step-intro">${esc(step.intro[locale])}</p>` : ''}
        ${optionsHtml}
        <div class="${hasSinglePortrait ? 'two-col' : 'one-col'}">
          <div class="col-copy">
            ${instructionsHtml}
            ${notesHtml}
            ${tableHtml}
            ${settlementHtml}
            ${calloutHtml}
          </div>
          ${hasSinglePortrait ? `<div class="col-fig">${renderFig(figs[0])}</div>` : ''}
        </div>
        ${hasSingleWide ? `<div style="margin-top:10px;">${renderFig(figs[0])}</div>` : ''}
        ${hasDual ? `<div class="dual-figs">${figs.map(renderFig).join('')}</div>` : ''}
      </section>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
  @page { size: A4 portrait; margin: 13mm 14mm 14mm 14mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #050505;
    background: #FFFFFF;
    font-size: 10px;
    line-height: 1.48;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .top-meta {
    display: flex; align-items: center; justify-content: space-between;
    padding-bottom: 10px; margin-bottom: 12px; border-bottom: 1px solid #E5E7EB;
  }
  .kicker { font-size: 8.5px; font-weight: 700; letter-spacing: 0.08em; color: #64748B; text-transform: uppercase; }
  .badge {
    display: inline-block; background: #FFC700; color: #050505;
    font-size: 8.5px; font-weight: 800; letter-spacing: 0.07em;
    padding: 3px 9px; border-radius: 3px;
  }
  .next-badge {
    display: inline-block; background: #EEF2FF; color: #4338CA; border: 1px solid #C7D2FE;
    font-size: 8px; font-weight: 800; letter-spacing: 0.07em;
    padding: 2.5px 8px; border-radius: 3px; margin-left: 6px; text-transform: uppercase;
  }
  .next-banner {
    background: #EEF2FF; border: 1px solid #C7D2FE; border-left: 3.5px solid #4338CA;
    border-radius: 6px; padding: 7px 10px; margin: 8px 0 10px;
  }
  .next-banner-title { font-size: 9px; font-weight: 800; color: #312E81; }
  .next-banner-body { font-size: 8.2px; color: #3730A3; margin-top: 2px; line-height: 1.4; }
  h1 { margin: 8px 0 6px; font-size: 22px; font-weight: 800; letter-spacing: -0.035em; line-height: 1.15; }
  .lead { margin: 0 0 12px; font-size: 10.5px; color: #334155; line-height: 1.5; }
  .overview {
    display: grid; grid-template-columns: repeat(${pb.overview.length}, 1fr); gap: 8px;
    border-top: 2px solid #050505; border-bottom: 1px solid #CBD5E1;
    padding: 8px 0; margin-bottom: 14px;
  }
  .ov-step { font-size: 7.5px; font-weight: 800; letter-spacing: 0.08em; color: #64748B; }
  .ov-lbl { font-size: 9.5px; font-weight: 800; color: #050505; margin-top: 2px; }
  .ov-det { font-size: 8.5px; color: #475569; margin-top: 1px; line-height: 1.3; }

  .step-section { margin-bottom: 16px; break-inside: avoid; page-break-inside: avoid; }
  .step-bar {
    display: flex; align-items: center; gap: 8px;
    padding-bottom: 5px; border-bottom: 1.8px solid #050505; margin-bottom: 8px;
  }
  .step-pill {
    background: #050505; color: #FFC700; font-size: 8.5px; font-weight: 800;
    letter-spacing: 0.08em; padding: 3px 8px; border-radius: 3px; white-space: nowrap;
  }
  .step-title { font-size: 12.5px; font-weight: 800; letter-spacing: -0.02em; flex: 1; }
  .step-dur { font-size: 8.5px; font-weight: 600; color: #64748B; }

  .path-bar {
    display: inline-flex; align-items: center; gap: 7px;
    background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 5px;
    padding: 4px 8px; margin-bottom: 9px; font-size: 9px;
  }
  .path-lbl { font-size: 7.5px; font-weight: 800; letter-spacing: 0.08em; color: #64748B; }
  .path-val { font-weight: 700; color: #050505; }
  .step-intro { margin: 0 0 8px; font-size: 9.5px; color: #334155; }

  .two-col { display: grid; grid-template-columns: 1.42fr 1fr; gap: 14px; align-items: start; }
  .one-col { display: block; }
  .inst-row { display: flex; align-items: flex-start; gap: 7px; margin-bottom: 6px; }
  .inst-num {
    width: 16px; height: 16px; border: 1.3px solid #050505; border-radius: 3px;
    display: flex; align-items: center; justify-content: center;
    font-size: 8.5px; font-weight: 800; flex-shrink: 0; margin-top: 1px;
  }
  .inst-text { font-size: 9.5px; color: #1E293B; line-height: 1.45; }
  .note-line {
    font-size: 9px; color: #334155; padding-left: 8px;
    border-left: 2px solid #CBD5E1; margin-top: 5px;
  }

  .fig-box { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 7px; }
  .fig-frame { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 6px; overflow: hidden; text-align: center; }
  .fig-frame img { width: 100%; max-height: 290px; object-fit: contain; display: block; margin: 0 auto; }
  .fig-box-wide { grid-column: 1 / -1; }
  .fig-box-wide .fig-frame img { max-height: 440px; }
  .fig-cap { margin-top: 5px; font-size: 8px; color: #475569; line-height: 1.38; }
  .dual-figs { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px; }

  .opt-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 10px; }
  .opt-card { border: 1px solid #E2E8F0; border-radius: 7px; padding: 8px; background: #FFFFFF; }
  .opt-popular { border: 1.5px solid #FFC700; background: #FFFDF2; }
  .opt-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3px; }
  .opt-badge { font-size: 7px; font-weight: 800; letter-spacing: 0.06em; color: #64748B; }
  .pop-tag { background: #FFC700; color: #050505; font-size: 7px; font-weight: 800; padding: 1px 5px; border-radius: 3px; }
  .opt-title { font-size: 10px; font-weight: 800; color: #050505; }
  .opt-lead { font-size: 8.5px; font-weight: 700; color: #1E293B; margin-top: 2px; }
  .opt-body { font-size: 8px; color: #475569; margin-top: 2px; }
  .opt-ex { font-size: 8px; font-weight: 700; color: #050505; margin-top: 5px; padding-top: 4px; border-top: 1px solid #E2E8F0; }

  .tbl-wrap { margin-top: 9px; }
  .tbl-title { font-size: 9px; font-weight: 800; margin-bottom: 2px; }
  .tbl-sub { font-size: 8px; color: #64748B; margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; font-size: 8.5px; border: 1px solid #E2E8F0; }
  th { background: #F8FAFC; padding: 5px 7px; font-size: 7.5px; font-weight: 800; color: #64748B; border-bottom: 1.3px solid #050505; text-transform: uppercase; }
  td { padding: 5px 7px; border-top: 1px solid #F1F5F9; color: #050505; }
  tr.bold-row td { background: #F8FAFC; font-weight: 800; }
  .hl-pill { background: #FFC700; color: #050505; font-weight: 800; padding: 1.5px 6px; border-radius: 3px; }

  .settle-box { margin-top: 9px; border: 1.3px solid #050505; border-radius: 7px; overflow: hidden; }
  .settle-head { display: flex; justify-content: space-between; align-items: center; padding: 6px 9px; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; }
  .settle-title { font-size: 9.5px; font-weight: 800; }
  .settle-sub { font-size: 8px; color: #64748B; }
  .settle-badge { font-size: 7.5px; font-weight: 800; padding: 2px 6px; border: 1px solid #CBD5E1; border-radius: 3px; background: #FFF; }
  .settle-body { padding: 7px 9px; }
  .settle-row { display: flex; justify-content: space-between; font-size: 8.5px; margin-bottom: 4px; }
  .settle-total { display: flex; justify-content: space-between; align-items: center; padding-top: 5px; margin-top: 5px; border-top: 1.3px solid #050505; font-size: 9.5px; font-weight: 800; }

  .callout {
    margin-top: 9px; background: #FFFDF2; border-left: 3.5px solid #FFC700;
    padding: 7px 9px; font-size: 8.5px; line-height: 1.45; color: #1E293B;
  }
  .callout-warn { background: #FEF2F2; border-left-color: #DC2626; }

  .cheat-box {
    margin-bottom: 16px; break-inside: avoid; page-break-inside: avoid;
    background: #FFFDF2; border: 1.8px solid #050505; border-radius: 9px; padding: 11px 12px;
  }
  .cheat-sub { margin: 4px 0 9px; font-size: 9px; color: #334155; }
  .cheat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .cheat-card { background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 7px; padding: 8px 9px; }
  .cheat-badge {
    display: inline-block; background: #FFC700; color: #050505;
    font-size: 7.5px; font-weight: 800; letter-spacing: 0.06em; padding: 2px 6px; border-radius: 3px;
  }
  .cheat-title { font-size: 10px; font-weight: 800; color: #050505; margin-top: 4px; }
  .cheat-detail { font-size: 8.4px; color: #334155; margin-top: 2px; line-height: 1.4; }

  .check-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 6px; }
  .check-h { font-size: 8px; font-weight: 800; letter-spacing: 0.07em; color: #64748B; text-transform: uppercase; margin-bottom: 5px; }
  .check-item { display: flex; gap: 6px; font-size: 8.5px; color: #1E293B; margin-bottom: 4px; }
  .check-box { width: 10px; height: 10px; border: 1.2px solid #050505; border-radius: 2px; flex-shrink: 0; margin-top: 2px; }

  .faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 6px; }
  .faq-q { font-size: 9px; font-weight: 800; color: #050505; }
  .faq-a { font-size: 8.3px; color: #334155; margin-top: 2px; line-height: 1.42; }

  .gloss-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
    margin-top: 12px; padding-top: 8px; border-top: 1.3px solid #050505;
  }
  .gloss-t { font-size: 8.5px; font-weight: 800; color: #050505; }
  .gloss-d { font-size: 7.8px; color: #475569; margin-top: 1px; }

  .doc-foot {
    margin-top: 14px; padding-top: 8px; border-top: 1.5px solid #050505;
    display: flex; justify-content: space-between; align-items: center;
    font-size: 8.5px; color: #475569;
  }
</style>
</head>
<body>
  <div class="top-meta">
    ${wordmarkHtml}
    <span class="kicker">${esc(pb.kicker[locale])}</span>
  </div>

  <span class="badge">${esc(pb.badge[locale])}</span>${pb.nextUpdateBanner ? `<span class="next-badge">${esc(pb.nextUpdateBanner[locale].badge)}</span>` : ''}
  <h1>${esc(pb.title[locale])}</h1>
  ${
    pb.nextUpdateBanner
      ? `<div class="next-banner">
          <div class="next-banner-title">${esc(pb.nextUpdateBanner[locale].title)}</div>
          <div class="next-banner-body">${esc(pb.nextUpdateBanner[locale].body)}</div>
        </div>`
      : ''
  }
  <p class="lead">${esc(pb.summary[locale])}</p>

  <div class="overview">
    ${pb.overview
      .map(
        (o) => `<div>
          <div class="ov-step">${t('STEP', 'LANGKAH')} ${esc(o.stepNo)}</div>
          <div class="ov-lbl">${esc(o.label[locale])}</div>
          <div class="ov-det">${esc(o.detail[locale])}</div>
        </div>`
      )
      .join('')}
  </div>

  ${stepsHtml}

  ${
    pb.cheatSheet
      ? `<section class="cheat-box">
          <div class="step-bar" style="margin-bottom:4px;">
            <span class="step-pill">${t('PRINT FOR COUNTER', 'CETAK UNTUK KAUNTER')}</span>
            <span class="step-title">${esc(pb.cheatSheet.title[locale])}</span>
          </div>
          <p class="cheat-sub">${esc(pb.cheatSheet.subtitle[locale])}</p>
          <div class="cheat-grid">
            ${pb.cheatSheet.steps[locale]
              .map(
                (cs) => `<div class="cheat-card">
                  <span class="cheat-badge">${esc(cs.badge)}</span>
                  <div class="cheat-title">${esc(cs.title)}</div>
                  <div class="cheat-detail">${esc(cs.detail)}</div>
                </div>`
              )
              .join('')}
          </div>
        </section>`
      : ''
  }

  <section class="step-section">
    <div class="step-bar">
      <span class="step-pill">${t('CHECKLIST', 'SEMAKAN')}</span>
      <span class="step-title">${esc(pb.checklistTitle[locale])}</span>
    </div>
    <div class="check-grid">
      ${pb.checklists
        .map(
          (g) => `<div>
            <div class="check-h">${esc(g.heading[locale])}</div>
            ${g.items[locale]
              .map((it) => `<div class="check-item"><span class="check-box"></span><span>${esc(it)}</span></div>`)
              .join('')}
          </div>`
        )
        .join('')}
    </div>
  </section>

  <section class="step-section">
    <div class="step-bar">
      <span class="step-pill">${t('FAQ', 'SOALAN LAZIM')}</span>
      <span class="step-title">${t('Most Common Questions from Merchants', 'Soalan Paling Kerap Ditanya Peniaga')}</span>
    </div>
    <div class="faq-grid">
      ${pb.faqs
        .map(
          (f, i) => `<div>
            <div class="faq-q">${i + 1}. ${esc(f.question[locale])}</div>
            <div class="faq-a">${esc(f.answer[locale])}</div>
          </div>`
        )
        .join('')}
    </div>
    <div class="gloss-grid">
      ${pb.glossary
        .map(
          (g) => `<div>
            <div class="gloss-t">${esc(g.term[locale])}</div>
            <div class="gloss-d">${esc(g.definition[locale])}</div>
          </div>`
        )
        .join('')}
    </div>
    <div class="doc-foot">
      <div><strong>${t('Need help?', 'Perlukan bantuan?')}</strong> ${t('Chat with Risev Support on WhatsApp (+60 10-464 8598)', 'Hubungi Sokongan Risev di WhatsApp (+60 10-464 8598)')}</div>
      <div style="font-weight:800;color:#050505;">docs.risev.app</div>
    </div>
  </section>
</body>
</html>`;
}

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true });
  } catch (err) {
    for (const channel of ['chrome', 'msedge']) {
      try {
        return await chromium.launch({ headless: true, channel });
      } catch (_) {}
    }
    throw err;
  }
}

const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  for (const pb of PLAYBOOKS) {
    for (const locale of ['en', 'ms']) {
      const html = renderPlaybookHtml(pb, locale);
      await page.setContent(html, { waitUntil: 'networkidle' });
      const outFile = path.join(PDF_DIR, `${pb.slug}-${locale}.pdf`);
      await page.pdf({
        path: outFile,
        format: 'A4',
        printBackground: true,
        margin: { top: '12mm', right: '13mm', bottom: '13mm', left: '13mm' },
      });
      const kb = Math.round(fs.statSync(outFile).size / 1024);
      console.log(`PDF OK: public/pdfs/${pb.slug}-${locale}.pdf (${kb} KB)`);
    }
  }
} finally {
  await browser.close();
}
console.log(`ALL_${PLAYBOOKS.length * 2}_PDFS_GENERATED`);
