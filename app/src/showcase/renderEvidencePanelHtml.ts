/** Static-only renderer: no network I/O or GitHub API calls. */
import type { EvidenceLevel, EvidencePanelModel } from "./evidenceTypes";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function levelLabel(level: EvidenceLevel): string {
  const map: Record<EvidenceLevel, string> = {
    test_evidence: "Test evidence",
    selected_control_partial: "Selected control - partial evidence",
    process_evidence: "Process evidence",
    summary_only: "Summary only",
    planned: "Planned / not demonstrated",
    gap: "Residual gap",
    not_applicable: "Not applicable",
  };
  return map[level];
}

function levelClass(level: EvidenceLevel): string {
  return `level level-${level.replace(/_/g, "-")}`;
}

export function renderEvidencePanelHtml(model: EvidencePanelModel): string {
  const { sections, snapshot } = model;

  const bannerHtml = sections.banners
    .map(
      (banner) =>
        `<aside class="ev-banner" data-snippet-id="${escapeHtml(banner.snippetId)}"><p>${escapeHtml(banner.approvedText)}</p></aside>`
    )
    .join("\n");

  const laneRows = sections.deliveryLanes
    .map((row) => {
      const links = row.publicLinks
        .map(
          (link) =>
            `<span class="artifact-pointer"><strong>${escapeHtml(link.label)}</strong><code>${escapeHtml(link.href)}</code></span>`
        )
        .join("");
      return `<tr data-lane="${row.laneNumber}">
        <td><strong>L${row.laneNumber}</strong></td>
        <td>${escapeHtml(row.title)}</td>
        <td><span class="${levelClass(row.tests.level)}">${escapeHtml(levelLabel(row.tests.level))}</span>${row.tests.command ? `<br><code>${escapeHtml(row.tests.command)}</code>` : ""}</td>
        <td><span class="${levelClass(row.controls.level)}">${escapeHtml(levelLabel(row.controls.level))}</span><br><span class="ev-muted">${escapeHtml(row.controls.srsRefs.join(", ") || "none")}</span></td>
        <td>${escapeHtml(row.residualRiskRefs.join(", ") || "none")}</td>
        <td>${links}</td>
      </tr>`;
    })
    .join("\n");

  const reviewGateList = sections.reviewGates
    .map(
      (gate, index) =>
        `<li><strong>${index + 1}</strong><span>${escapeHtml(gate)}</span></li>`
    )
    .join("\n");

  const controlRows = sections.controls
    .map(
      (control) =>
        `<tr><td>${escapeHtml(control.srsRef)}</td><td><span class="${levelClass(control.level)}">${escapeHtml(levelLabel(control.level))}</span></td><td>${escapeHtml(control.publicPointer)}</td><td>${escapeHtml(control.relatedLanes.map((number) => `L${number}`).join(", "))}</td></tr>`
    )
    .join("\n");

  const artifactList = sections.artifactLinks
    .map(
      (link) =>
        `<li><strong>${escapeHtml(link.label)}</strong><br><code>${escapeHtml(link.href)}</code></li>`
    )
    .join("\n");

  const riskRows = sections.residualRisks
    .map(
      (risk) =>
        `<tr><td><strong>${escapeHtml(risk.id)}</strong></td><td>${escapeHtml(risk.summary)}</td><td>${escapeHtml(risk.relatedLanes.map((number) => `L${number}`).join(", "))}</td></tr>`
    )
    .join("\n");

  return `<div class="evidence-panel" data-testid="evidence-panel-root">
  <header class="ev-hero">
    <div class="ev-brand-row">
      <span class="ev-mark" aria-hidden="true">SDLC</span>
      <div>
        <p class="ev-eyebrow">Governed delivery evidence</p>
        <h1>SDLC evidence panel</h1>
      </div>
    </div>
    <p class="ev-meta">Snapshot ${escapeHtml(snapshot.issuedAt)} | ${escapeHtml(snapshot.repo)} | ${escapeHtml(snapshot.snapshotLabel)}</p>
    <p class="ev-boundary">${escapeHtml(snapshot.publicationBoundaryNote)}</p>
    <p class="ev-retrospective">${escapeHtml(snapshot.retrospectiveNote)}</p>
  </header>

  <section class="ev-grid ev-grid-three" data-testid="claim-banners">${bannerHtml}</section>

  <section class="ev-card" data-testid="delivery-lanes">
    <div class="ev-section-head">
      <h2>Curated delivery lanes</h2>
      <span class="ev-chip">Process overview</span>
    </div>
    <div class="ev-table-wrap">
      <table><thead><tr><th>Lane</th><th>Delivery slice</th><th>Tests</th><th>Controls</th><th>Public risks</th><th>Repository pointers</th></tr></thead><tbody>${laneRows}</tbody></table>
    </div>
  </section>

  <section class="ev-grid">
    <div class="ev-card" data-testid="review-gates">
      <div class="ev-section-head"><h2>Review gates</h2><span class="ev-chip">Human accountable</span></div>
      <ol class="gate-list">${reviewGateList}</ol>
    </div>
    <div class="ev-card" data-testid="tests">
      <div class="ev-section-head"><h2>Test evidence</h2><span class="ev-chip">Hard gates</span></div>
      <p>Unit command: <code>${escapeHtml(sections.tests.primaryCommand)}</code></p>
      <p>Browser command: <code>${escapeHtml(sections.tests.secondaryCommand)}</code></p>
      <p class="ev-muted">Working directory: <code>${escapeHtml(sections.tests.workingDirectory)}</code>. Anchor lane L${sections.tests.anchorLane}. ${escapeHtml(levelLabel(sections.tests.level))}.</p>
    </div>
  </section>

  <section class="ev-card" data-testid="selected-controls">
    <div class="ev-section-head"><h2>Selected controls</h2><span class="ev-chip">Partial evidence</span></div>
    <div class="ev-table-wrap">
      <table><thead><tr><th>Control ref</th><th>Level</th><th>Pointer</th><th>Lanes</th></tr></thead><tbody>${controlRows}</tbody></table>
    </div>
  </section>

  <section class="ev-grid">
    <div class="ev-card" data-testid="artifact-links">
      <div class="ev-section-head"><h2>Public artifact pointers</h2><span class="ev-chip">Public only</span></div>
      <ul>${artifactList}</ul>
    </div>
    <div class="ev-card" data-testid="residual-risks">
      <div class="ev-section-head"><h2>Public residual risks</h2><span class="ev-chip">Human review</span></div>
      <div class="ev-table-wrap">
        <table><thead><tr><th>ID</th><th>Summary</th><th>Lanes</th></tr></thead><tbody>${riskRows}</tbody></table>
      </div>
    </div>
  </section>

  <footer class="ev-footer" data-testid="publication-status">
    <p><strong>Human-reviewed public snapshot.</strong> Verification is grounded in acceptance criteria and curated public pointers. Publication was authorized by the repository owner for this bounded showcase.</p>
    <p>${escapeHtml(sections.lifecyclePointer.label)}: <code>${escapeHtml(sections.lifecyclePointer.href)}</code></p>
  </footer>
</div>`;
}
