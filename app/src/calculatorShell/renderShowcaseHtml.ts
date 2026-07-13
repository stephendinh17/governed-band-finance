import { CLAIM_SAFE_FOOTER_HTML } from "./claimSafeCopy";
import type { ShowcasePageModel } from "./types";

function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const SHOWCASE_CSS = `
:root {
  --gbf-bg: #f3f5f7;
  --gbf-card: #ffffff;
  --gbf-ink: #121722;
  --gbf-text: #26303d;
  --gbf-muted: #667381;
  --gbf-line: #d8dee6;
  --gbf-teal: #11756f;
  --gbf-blue: #2f5f98;
  --gbf-gold: #b7791f;
  --gbf-red: #ad3f32;
  --gbf-ok-bg: #e6f4ef;
  --gbf-ok: #116149;
  --gbf-warn-bg: #fff5e6;
  --gbf-warn: #8a4b12;
  --gbf-shadow: 0 18px 45px rgba(18, 23, 34, 0.11);
}
* { box-sizing: border-box; }
body.gbf-showcase {
  margin: 0;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  background: linear-gradient(180deg, #e8edf2 0, var(--gbf-bg) 340px);
  color: var(--gbf-text);
  line-height: 1.45;
}
.gbf-wrap {
  width: min(1160px, calc(100% - 32px));
  margin: 0 auto;
  padding: 24px 0 40px;
}
.gbf-header {
  display: grid;
  gap: 22px;
  padding: 24px;
  border: 1px solid rgba(18, 23, 34, 0.08);
  border-radius: 8px;
  background: var(--gbf-card);
  box-shadow: var(--gbf-shadow);
}
.gbf-brand-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.gbf-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.gbf-mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 8px;
  background: var(--gbf-ink);
  color: #ffffff;
  font-weight: 800;
  letter-spacing: 0;
}
.gbf-eyebrow {
  margin: 0 0 2px;
  color: var(--gbf-teal);
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
}
.gbf-header h1 {
  font-size: clamp(2rem, 5vw, 4.4rem);
  line-height: 0.95;
  margin: 0;
  color: var(--gbf-ink);
  letter-spacing: 0;
}
.gbf-meta { color: var(--gbf-muted); font-size: 0.95rem; }
.gbf-status-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.gbf-pill {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  background: #f8fafb;
  color: var(--gbf-text);
  font-size: 0.8rem;
  font-weight: 700;
}
.gbf-pill--teal { border-color: #addbd5; color: var(--gbf-teal); background: #eefaf8; }
.gbf-pill--gold { border-color: #efd09c; color: var(--gbf-gold); background: #fff8ea; }
.gbf-shell {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin-top: 18px;
}
.gbf-panel {
  border: 1px solid var(--gbf-line);
  border-radius: 8px;
  background: var(--gbf-card);
  box-shadow: 0 10px 28px rgba(18, 23, 34, 0.07);
}
.gbf-panel-pad { padding: 18px; }
.gbf-selector { margin: 0; }
.gbf-selector label {
  display: block;
  color: var(--gbf-ink);
  font-weight: 800;
  margin-bottom: 0.45rem;
}
.gbf-selector-note {
  margin: 0 0 0.8rem;
  color: var(--gbf-muted);
  font-size: 0.9rem;
}
.gbf-current-scenario {
  display: none;
  margin: 0 0 0.55rem;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #d5dee8;
  background: #f8fafb;
  color: var(--gbf-ink);
  font-size: 0.9rem;
  font-weight: 750;
}
.gbf-selector select {
  width: 100%;
  max-width: 100%;
  padding: 0.75rem 0.85rem;
  border: 1px solid #aeb8c4;
  border-radius: 8px;
  background: #ffffff;
  color: var(--gbf-ink);
  font-size: 1rem;
}
.gbf-totals {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
}
.gbf-total-card {
  min-height: 92px;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  background: #fbfcfd;
}
.gbf-total-card.is-primary {
  background: #eef7f5;
  border-color: #afd9d2;
}
.gbf-totals dt {
  font-size: 0.76rem;
  color: var(--gbf-muted);
  font-weight: 800;
  margin: 0 0 8px;
  text-transform: uppercase;
}
.gbf-totals dd {
  margin: 0;
  color: var(--gbf-ink);
  font-size: 1.35rem;
  font-weight: 850;
}
.gbf-reconcile {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--gbf-ok-bg);
  border: 1px solid #b8dcc8;
  color: var(--gbf-ok);
  padding: 12px 14px;
  border-radius: 8px;
  margin: 1rem 0;
  font-weight: 800;
}
.gbf-reconcile::before {
  content: "";
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--gbf-ok);
  flex: 0 0 auto;
}
.gbf-table-wrap { overflow-x: auto; }
table.gbf-payouts {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: var(--gbf-card);
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  font-size: 0.95rem;
  overflow: hidden;
}
table.gbf-payouts th,
table.gbf-payouts td {
  padding: 0.78rem 0.9rem;
  text-align: left;
  border-bottom: 1px solid #e2e6ea;
}
table.gbf-payouts th {
  background: #eef2f6;
  color: var(--gbf-muted);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0;
}
table.gbf-payouts td:last-child {
  color: var(--gbf-ink);
  font-weight: 800;
}
.gbf-versions {
  font-size: 0.85rem;
  color: var(--gbf-muted);
  margin: 1rem 0 0;
}
.gbf-panel-warn {
  background: var(--gbf-warn-bg);
  border: 1px solid #e8c9a0;
  color: var(--gbf-warn);
  padding: 1rem 1.1rem;
  border-radius: 8px;
  margin: 0;
}
.gbf-caveats {
  padding: 14px 18px;
  border: 1px solid var(--gbf-line);
  border-radius: 8px;
  background: #ffffff;
  font-size: 0.84rem;
  color: var(--gbf-muted);
}
.gbf-caveat { margin: 0.35rem 0; }
.gbf-aside {
  display: grid;
  gap: 12px;
  align-content: start;
}
.gbf-proof-card {
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--gbf-line);
  background: #ffffff;
}
.gbf-proof-card h2 {
  margin: 0 0 10px;
  color: var(--gbf-ink);
  font-size: 1rem;
}
.gbf-proof-card ul {
  margin: 0;
  padding-left: 1.1rem;
  color: var(--gbf-muted);
}
.gbf-proof-card li { margin: 0.45rem 0; }
@media (min-width: 640px) {
  .gbf-totals { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 960px) {
  .gbf-wrap { padding: 32px 0 48px; }
  .gbf-header { padding: 30px; }
  .gbf-shell { grid-template-columns: minmax(0, 2fr) 340px; align-items: start; }
  table.gbf-payouts { font-size: 1rem; }
}
@media (max-width: 520px) {
  .gbf-current-scenario { display: block; }
  .gbf-selector select { font-size: 0.92rem; }
  .gbf-header h1 { font-size: 2rem; line-height: 1.02; }
}
`;

/** Inject showcase styles once (browser bundle path; full HTML path embeds via renderShowcaseHtml). */
export function ensureShowcaseStyles(doc: Document = document): void {
  if (doc.getElementById("gbf-showcase-css")) return;
  const style = doc.createElement("style");
  style.id = "gbf-showcase-css";
  style.textContent = SHOWCASE_CSS;
  doc.head.appendChild(style);
}

function renderMetaHeader(model: ShowcasePageModel): string {
  const { meta } = model.state;
  return `
<header class="gbf-header">
  <div class="gbf-brand-row">
    <div class="gbf-brand">
      <span class="gbf-mark" aria-hidden="true">GBF</span>
      <div>
        <p class="gbf-eyebrow">Governed Band Finance</p>
        <p class="gbf-meta">${esc(meta.venueName)} | ${esc(meta.gigLabel)} | ${esc(meta.dateIso)}</p>
      </div>
    </div>
    <div class="gbf-status-row" aria-label="Showcase status">
      <span class="gbf-pill gbf-pill--teal">Deterministic split engine</span>
      <span class="gbf-pill gbf-pill--gold">Evidence gated</span>
    </div>
  </div>
  <h1>${esc(meta.bandName)}</h1>
</header>`;
}

function renderSelector(model: ShowcasePageModel): string {
  const selected = model.fixtures.find((f) => f.id === model.selectedFixtureId);
  const options = model.fixtures
    .map(
      (f) =>
        `<option value="${esc(f.id)}"${
          f.id === model.selectedFixtureId ? " selected" : ""
        }>${esc(f.label)}</option>`
    )
    .join("\n");
  return `
<div class="gbf-selector">
  <label for="gbf-fixture-select">Scenario</label>
  <p class="gbf-selector-note">Synthetic fixtures exercise expenses, leader cuts, tips, shortfalls, zero weights, and non-USD currency exponents.</p>
  <p class="gbf-current-scenario">${esc(selected?.label ?? "")}</p>
  <select id="gbf-fixture-select" name="fixture" aria-label="Synthetic fixture scenario">${options}</select>
</div>`;
}

function renderSuccessBody(model: ShowcasePageModel): string {
  const { state } = model;
  if (state.status !== "success") return "";

  const rows = state.rows
    .map(
      (r) => `
<tr>
  <td>${esc(r.displayName)}${r.role ? ` <span class="gbf-meta">(${esc(r.role)})</span>` : ""}</td>
  <td>${esc(r.baseDisplay)}</td>
  <td>${esc(r.tipsDisplay)}</td>
  <td>${esc(r.totalDisplay)}</td>
</tr>`
    )
    .join("");

  return `
<section class="gbf-totals" aria-label="Waterfall totals">
  <div class="gbf-total-card is-primary"><dt>Gross</dt><dd>${esc(state.totals.grossDisplay)}</dd></div>
  <div class="gbf-total-card"><dt>Tips</dt><dd>${esc(state.totals.tipsDisplay)}</dd></div>
  <div class="gbf-total-card"><dt>Expenses</dt><dd>${esc(state.totals.expensesDisplay)}</dd></div>
  <div class="gbf-total-card"><dt>Leader cut</dt><dd>${esc(state.totals.cutDisplay)}</dd></div>
  <div class="gbf-total-card is-primary"><dt>Distributed total</dt><dd>${esc(state.totals.distributedDisplay)}</dd></div>
</section>
<div class="gbf-reconcile" role="status" data-reconciled="true">Reconciliation: totals match gross (${esc(state.totals.grossDisplay)}) - engine reconciled.</div>
<div class="gbf-table-wrap">
  <table class="gbf-payouts">
    <thead>
      <tr><th>Member</th><th>Base</th><th>Tips</th><th>Total</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
</div>
<p class="gbf-versions">Engine ${esc(state.breakdown.engineVersion)} | Formula ${esc(state.breakdown.formulaVersion)} | Payload schema v${state.breakdown.payloadSchemaVersion}</p>`;
}

function renderDeficitBody(model: ShowcasePageModel): string {
  const { state } = model;
  if (state.status !== "deficit") return "";
  return `
<div class="gbf-panel-warn" role="alert">
  <p><strong>Deficit:</strong> ${esc(state.panel.message)}</p>
  <p>Base pool: ${esc(state.panel.basePoolDisplay)} | Required: ${esc(state.panel.requiredDisplay)}</p>
</div>`;
}

function renderInvalidBody(model: ShowcasePageModel): string {
  const { state } = model;
  if (state.status !== "invalid_input") return "";
  return `
<div class="gbf-panel-warn" role="alert">
  <p><strong>Invalid input</strong> (${esc(state.panel.field)}): ${esc(state.panel.reason)}</p>
</div>`;
}

function renderMainContent(model: ShowcasePageModel): string {
  return (
    renderMetaHeader(model) +
    renderSelector(model) +
    (model.state.status === "success"
      ? renderSuccessBody(model)
      : model.state.status === "deficit"
        ? renderDeficitBody(model)
        : renderInvalidBody(model))
  );
}

function renderProofAside(): string {
  return `<aside class="gbf-aside" aria-label="Governance proof">
  <div class="gbf-proof-card">
    <h2>Proof Surface</h2>
    <ul>
      <li>Integer minor-unit math</li>
      <li>Browser integration regression</li>
      <li>Claim-safe public caveats</li>
    </ul>
  </div>
  <footer class="gbf-caveats" aria-label="Claim-safe caveats">
    ${CLAIM_SAFE_FOOTER_HTML}
  </footer>
</aside>`;
}

/** Full static HTML document for Jest / SSR-style tests and initial paint. */
export function renderShowcaseHtml(model: ShowcasePageModel): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Governed Band Finance - Calculator Showcase</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <style>${SHOWCASE_CSS}</style>
</head>
<body class="gbf-showcase">
  <main class="gbf-wrap" id="gbf-root">
    <div class="gbf-shell">
      <section class="gbf-panel gbf-panel-pad" aria-label="Calculator workspace">
        ${renderMainContent(model)}
      </section>
      ${renderProofAside()}
    </div>
  </main>
</body>
</html>`;
}

/** Inner HTML fragment for client-side fixture switching (no full document). */
export function renderShowcaseFragment(model: ShowcasePageModel): string {
  return `<div class="gbf-shell">
    <section class="gbf-panel gbf-panel-pad" aria-label="Calculator workspace">
      ${renderMainContent(model)}
    </section>
    ${renderProofAside()}
  </div>`;
}
