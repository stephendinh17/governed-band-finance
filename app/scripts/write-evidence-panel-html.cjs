/* Generates app/public/evidence-panel.html from compiled showcase modules. */
const fs = require("fs");
const path = require("path");

const { buildEvidencePanelModel } = require("../dist/src/showcase/evidencePanelModel");
const { renderEvidencePanelHtml } = require("../dist/src/showcase/renderEvidencePanelHtml");

const body = renderEvidencePanelHtml(buildEvidencePanelModel());
const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Governed Band Finance - SDLC Evidence Panel</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <style>
    :root {
      --ev-bg: #f4f6f8;
      --ev-card: #ffffff;
      --ev-ink: #121722;
      --ev-text: #283341;
      --ev-muted: #667381;
      --ev-line: #d9e0e7;
      --ev-teal: #11756f;
      --ev-blue: #2f5f98;
      --ev-gold: #b7791f;
      --ev-red: #ad3f32;
      --ev-green: #116149;
      --ev-shadow: 0 18px 42px rgba(18, 23, 34, 0.10);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: linear-gradient(180deg, #e8edf2 0, var(--ev-bg) 340px);
      color: var(--ev-text);
      line-height: 1.5;
    }
    a { color: var(--ev-blue); font-weight: 700; text-decoration-thickness: 0.08em; text-underline-offset: 0.18em; }
    code {
      display: inline-block;
      max-width: 100%;
      padding: 0.12rem 0.32rem;
      border: 1px solid #d2dbe4;
      border-radius: 6px;
      background: #f7f9fb;
      color: #1c2733;
      font-size: 0.84em;
      overflow-wrap: anywhere;
    }
    .evidence-panel {
      width: min(1180px, calc(100% - 32px));
      margin: 0 auto;
      padding: 26px 0 44px;
    }
    .ev-hero {
      padding: 26px;
      border: 1px solid rgba(18, 23, 34, 0.08);
      border-radius: 8px;
      background: var(--ev-card);
      box-shadow: var(--ev-shadow);
    }
    .ev-brand-row {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 0;
    }
    .ev-mark {
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border-radius: 8px;
      background: var(--ev-ink);
      color: #ffffff;
      font-weight: 850;
      letter-spacing: 0;
      flex: 0 0 auto;
    }
    .ev-eyebrow {
      margin: 0 0 2px;
      color: var(--ev-teal);
      font-size: 0.76rem;
      font-weight: 850;
      text-transform: uppercase;
    }
    h1 {
      margin: 0;
      color: var(--ev-ink);
      font-size: clamp(2.1rem, 5vw, 4.2rem);
      line-height: 0.98;
      letter-spacing: 0;
    }
    h2 {
      margin: 0;
      color: var(--ev-ink);
      font-size: 1.05rem;
      letter-spacing: 0;
    }
    .ev-meta {
      margin: 16px 0 0;
      color: var(--ev-muted);
      font-weight: 700;
      overflow-wrap: anywhere;
    }
    .ev-boundary {
      margin: 12px 0 0;
      padding: 12px 14px;
      border-left: 4px solid var(--ev-gold);
      background: #fff8ea;
      color: #6f430f;
      font-weight: 700;
    }
    .ev-retrospective {
      margin: 12px 0 0;
      color: var(--ev-muted);
      font-size: 0.9rem;
    }
    .ev-grid {
      display: grid;
      gap: 16px;
      grid-template-columns: minmax(0, 1fr);
      margin-top: 16px;
    }
    .ev-card,
    .ev-banner,
    .ev-footer {
      border: 1px solid var(--ev-line);
      border-radius: 8px;
      background: var(--ev-card);
      box-shadow: 0 10px 26px rgba(18, 23, 34, 0.06);
    }
    .ev-card { padding: 18px; margin-top: 16px; }
    .ev-grid .ev-card { margin-top: 0; }
    .ev-banner {
      min-height: 128px;
      padding: 16px;
      border-top: 4px solid var(--ev-teal);
    }
    .ev-banner p { margin: 0; color: var(--ev-text); font-weight: 700; }
    .ev-section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }
    .ev-chip {
      display: inline-flex;
      align-items: center;
      min-height: 30px;
      padding: 5px 9px;
      border-radius: 8px;
      border: 1px solid #c4d9ee;
      background: #eff6fc;
      color: var(--ev-blue);
      font-size: 0.78rem;
      font-weight: 850;
      white-space: nowrap;
    }
    .ev-table-wrap {
      width: 100%;
      overflow-x: auto;
      border: 1px solid var(--ev-line);
      border-radius: 8px;
    }
    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      min-width: 760px;
      background: #ffffff;
      font-size: 0.92rem;
    }
    th,
    td {
      padding: 0.72rem 0.78rem;
      text-align: left;
      vertical-align: top;
      border-bottom: 1px solid #e4e9ee;
    }
    th {
      background: #eef2f6;
      color: var(--ev-muted);
      font-size: 0.74rem;
      font-weight: 850;
      text-transform: uppercase;
      letter-spacing: 0;
    }
    tr:last-child td { border-bottom: 0; }
    ul { margin: 0; padding-left: 1.1rem; }
    li { margin: 0.45rem 0; }
    .gate-list { list-style: none; padding-left: 0; counter-reset: gate; }
    .gate-list li {
      display: grid;
      grid-template-columns: 32px minmax(0, 1fr);
      align-items: start;
      gap: 10px;
      padding: 9px 0;
      border-bottom: 1px solid #e5eaef;
    }
    .gate-list li:last-child { border-bottom: 0; }
    .gate-list li strong {
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: #e8f5ef;
      color: var(--ev-green);
    }
    .ev-muted { color: var(--ev-muted); }
    .artifact-pointer {
      display: grid;
      gap: 3px;
      margin-bottom: 9px;
    }
    .artifact-pointer:last-child { margin-bottom: 0; }
    .level {
      display: inline-flex;
      align-items: center;
      min-height: 28px;
      padding: 4px 8px;
      border-radius: 8px;
      border: 1px solid var(--ev-line);
      background: #f6f8fa;
      color: var(--ev-text);
      font-size: 0.78rem;
      font-weight: 850;
      white-space: nowrap;
    }
    .level-test-evidence { border-color: #b8dcc8; background: #e8f5ef; color: var(--ev-green); }
    .level-selected-control-partial,
    .level-process-evidence { border-color: #efd09c; background: #fff8ea; color: var(--ev-gold); }
    .level-gap { border-color: #efc0bb; background: #fff0ee; color: var(--ev-red); }
    .level-planned,
    .level-summary-only,
    .level-not-applicable { border-color: #d6dde5; background: #f7f9fb; color: var(--ev-muted); }
    .ev-footer {
      margin-top: 16px;
      padding: 18px;
      border-left: 4px solid var(--ev-teal);
    }
    .ev-footer p { margin: 0.45rem 0; }
    @media (min-width: 760px) {
      .ev-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ev-grid-three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .evidence-panel { padding-top: 32px; }
      .ev-hero { padding: 30px; }
    }
    @media (max-width: 520px) {
      .evidence-panel { width: min(100% - 20px, 1180px); padding-top: 16px; }
      .ev-hero { padding: 18px; }
      .ev-brand-row { align-items: flex-start; }
      .ev-mark { width: 44px; height: 44px; font-size: 0.82rem; }
      .ev-section-head { align-items: flex-start; flex-direction: column; }
      .ev-banner { min-height: auto; }
    }
  </style>
</head>
<body>
${body}
</body>
</html>
`;

const outDir = path.join(__dirname, "..", "public");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "evidence-panel.html"), page, "utf8");
