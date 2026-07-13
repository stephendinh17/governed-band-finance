import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { buildEvidencePanelModel } from "../evidencePanelModel";
import { PUBLIC_EVIDENCE_SNAPSHOT } from "../publicEvidenceSnapshot";
import { renderEvidencePanelHtml } from "../renderEvidencePanelHtml";

const FORBIDDEN_CLAIM_STEMS = [
  "certified",
  "compliant",
  "guaranteed",
  "audit pass",
  "production financial",
  "money movement",
  "banking",
  "custody",
];

const PRIVATE_MARKERS = [
  "/issues/",
  "issue #",
  "hubrunid",
  "feature-build",
  "offer pack",
  "monetiz",
  "pkg-",
  "rr-05",
  "_private/",
];

const EVIDENCE_PANEL_CONTROLS_SNIPPET =
  "This panel lists selected controls and supporting evidence from the governed SDLC. It is documentation of process choices - not a statement of certification, registration, or audit outcome.";

const EVIDENCE_PANEL_SDLC_SNIPPET =
  "Engineering work in this repo is AI-assisted under documented runbooks and human review gates. Agent outputs are evidence inputs; humans remain accountable for merge and release decisions.";

function allSnapshotText(): string {
  return JSON.stringify(PUBLIC_EVIDENCE_SNAPSHOT);
}

describe("PUBLIC_EVIDENCE_SNAPSHOT", () => {
  it("contains seven curated delivery lanes", () => {
    expect(
      PUBLIC_EVIDENCE_SNAPSHOT.deliveryLanes.map((row) => row.laneNumber)
    ).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(PUBLIC_EVIDENCE_SNAPSHOT.deliveryLanes.map((row) => row.title)).toEqual(
      [
        "Scope and boundaries",
        "Deterministic calculation engine",
        "Synthetic fixture validation",
        "Claim discipline",
        "Lifecycle discipline",
        "Public proof surfaces",
        "Verification and release review",
      ]
    );
  });

  it("anchors deterministic and browser verification commands", () => {
    const engineLane = PUBLIC_EVIDENCE_SNAPSHOT.deliveryLanes.find(
      (row) => row.laneNumber === 2
    );
    const releaseLane = PUBLIC_EVIDENCE_SNAPSHOT.deliveryLanes.find(
      (row) => row.laneNumber === 7
    );

    expect(engineLane?.tests).toEqual({
      command: "npm test",
      level: "test_evidence",
    });
    expect(releaseLane?.tests).toEqual({
      command: "npm run test:integration",
      level: "test_evidence",
    });
  });

  it("uses a contiguous public-only risk sequence", () => {
    expect(PUBLIC_EVIDENCE_SNAPSHOT.residualRisks.map((risk) => risk.id)).toEqual(
      [
        "PUB-R01",
        "PUB-R02",
        "PUB-R03",
        "PUB-R04",
        "PUB-R05",
        "PUB-R06",
        "PUB-R07",
        "PUB-R08",
      ]
    );
  });
});

describe("buildEvidencePanelModel", () => {
  it("produces the curated public sections", () => {
    const model = buildEvidencePanelModel();
    expect(model.sections.banners.length).toBeGreaterThanOrEqual(2);
    expect(model.sections.deliveryLanes).toHaveLength(7);
    expect(model.sections.reviewGates.length).toBeGreaterThanOrEqual(5);
    expect(model.sections.tests.primaryCommand).toBe("npm test");
    expect(model.sections.controls.length).toBeGreaterThan(0);
    expect(model.sections.artifactLinks.length).toBeGreaterThan(0);
    expect(model.sections.residualRisks.length).toBeGreaterThan(0);
    expect(model.sections.lifecyclePointer.href).toMatch(
      /github-lifecycle-playbook\.md/
    );
  });
});

describe("renderEvidencePanelHtml", () => {
  const html = renderEvidencePanelHtml(buildEvidencePanelModel());

  it("includes claim-safe banner snippets verbatim", () => {
    expect(html).toContain(EVIDENCE_PANEL_CONTROLS_SNIPPET);
    expect(html).toContain(EVIDENCE_PANEL_SDLC_SNIPPET);
  });

  it("includes required panel sections", () => {
    expect(html).toMatch(/data-testid="delivery-lanes"/);
    expect(html).toMatch(/data-testid="review-gates"/);
    expect(html).toMatch(/data-testid="tests"/);
    expect(html).toMatch(/data-testid="selected-controls"/);
    expect(html).toMatch(/data-testid="artifact-links"/);
    expect(html).toMatch(/data-testid="residual-risks"/);
    expect(html).toMatch(/data-testid="publication-status"/);
  });

  it("shows repository paths without unresolved local links", () => {
    expect(html).toContain("docs/public/github-lifecycle-playbook.md");
    expect(html).toContain("evidence/public/evidence-map.md");
    expect(html).not.toMatch(/<a\s+href=/i);
  });

  it("contains no forbidden claims or private markers", () => {
    const combined = `${html}\n${allSnapshotText()}`.toLowerCase();
    for (const stem of [...FORBIDDEN_CLAIM_STEMS, ...PRIVATE_MARKERS]) {
      expect(combined).not.toContain(stem);
    }
    expect(combined).not.toMatch(
      /\b[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/i
    );
  });

  it("render module is static-only", () => {
    const source = readFileSync(
      join(__dirname, "..", "renderEvidencePanelHtml.ts"),
      "utf8"
    );
    expect(source).not.toMatch(/\bfetch\s*\(/);
    expect(source).not.toMatch(/new\s+XMLHttpRequest/);
  });
});

describe("app/public/evidence-panel.html", () => {
  const pagePath = join(__dirname, "..", "..", "..", "public", "evidence-panel.html");

  it("exists as sanitized static HTML", () => {
    expect(existsSync(pagePath)).toBe(true);
    const page = readFileSync(pagePath, "utf8");
    expect(page).toMatch(/data-testid="delivery-lanes"/);
    expect(page).toMatch(/data-testid="review-gates"/);
    expect(page).not.toMatch(/fetch\s*\(/);
    expect(page).not.toMatch(/github\.com\/[^\s"']+\/issues\//i);
  });
});
