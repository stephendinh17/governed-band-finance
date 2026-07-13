import type {
  EvidenceLevel,
  PublicEvidenceSnapshot,
  PublicLink,
  SdlcLaneRow,
} from "./evidenceTypes";

function docLink(path: string, label: string): PublicLink {
  return { label, href: path };
}

function lane(
  laneNumber: number,
  title: string,
  options: {
    tests?: { command?: string; level: EvidenceLevel };
    controls: {
      srsRefs: string[];
      level: EvidenceLevel;
      notes?: string;
    };
    links: PublicLink[];
    residualRiskRefs: string[];
  }
): SdlcLaneRow {
  return {
    laneNumber,
    title,
    tests: options.tests ?? { level: "not_applicable" },
    controls: options.controls,
    publicLinks: options.links,
    residualRiskRefs: options.residualRiskRefs,
  };
}

export const PUBLIC_EVIDENCE_SNAPSHOT: PublicEvidenceSnapshot = {
  issuedAt: "2026-07-13",
  repo: "stephendinh17/governed-band-finance",
  snapshotLabel: "curated public evidence",
  publicationBoundaryNote:
    "This panel contains selected public summaries. The public issue tracker contains an explicitly labeled live workflow demonstration; earlier operational issues, raw execution records, internal operating material, business collateral, and unpublished source material remain outside the publication boundary.",
  retrospectiveNote:
    "This panel is a sanitized retrospective of the product delivery. The issue tracker separately records genuine workflow-demonstration work performed during public-release preparation; role labels identify software agents, while all GitHub activity is posted through the repository owner's account.",
  claimBanners: [
    {
      snippetId: "EVIDENCE-PANEL-CONTROLS",
      approvedText:
        "This panel lists selected controls and supporting evidence from the governed SDLC. It is documentation of process choices - not a statement of certification, registration, or audit outcome.",
    },
    {
      snippetId: "EVIDENCE-PANEL-SDLC",
      approvedText:
        "Engineering work in this repo is AI-assisted under documented runbooks and human review gates. Agent outputs are evidence inputs; humans remain accountable for merge and release decisions.",
    },
  ],
  deliveryLanes: [
    lane(1, "Scope and boundaries", {
      controls: {
        srsRefs: ["G-2", "G-3", "G-4"],
        level: "summary_only",
        notes: "Delivered behavior is separated from deferred product capability.",
      },
      links: [
        docLink("docs/public/design-summary.md", "Public design summary"),
        docLink("README.md", "Showcase overview"),
      ],
      residualRiskRefs: ["PUB-R01", "PUB-R04", "PUB-R06", "PUB-R07"],
    }),
    lane(2, "Deterministic calculation engine", {
      tests: { command: "npm test", level: "test_evidence" },
      controls: {
        srsRefs: ["G-1", "G-3"],
        level: "selected_control_partial",
        notes: "Deterministic arithmetic and compute-only boundaries are tested.",
      },
      links: [docLink("docs/public/design-summary.md", "Engine design summary")],
      residualRiskRefs: ["PUB-R07"],
    }),
    lane(3, "Synthetic fixture validation", {
      tests: { command: "npm test", level: "test_evidence" },
      controls: {
        srsRefs: ["G-1", "G-3"],
        level: "selected_control_partial",
        notes: "Only synthetic examples are used in the public demonstration.",
      },
      links: [
        docLink("docs/public/synthetic-fixtures.md", "Synthetic fixture guide"),
      ],
      residualRiskRefs: [],
    }),
    lane(4, "Claim discipline", {
      controls: {
        srsRefs: ["G-11"],
        level: "selected_control_partial",
        notes: "Approved wording and automated scans constrain public claims.",
      },
      links: [
        docLink(
          "docs/public/claim-safety-copy-bank.md",
          "Claim-safety copy bank"
        ),
        docLink("docs/public/verify-showcase.md", "Verification guide"),
      ],
      residualRiskRefs: ["PUB-R03", "PUB-R08"],
    }),
    lane(5, "Lifecycle discipline", {
      controls: {
        srsRefs: ["G-2", "NFR-STD-4"],
        level: "process_evidence",
        notes: "Role handoffs and human decision authority are explicit.",
      },
      links: [
        docLink(
          "docs/public/github-lifecycle-playbook.md",
          "Public lifecycle playbook"
        ),
        docLink("evidence/public/evidence-map.md", "Evidence map"),
        docLink(
          "evidence/public/controls/selected-controls-summary.md",
          "Selected controls summary"
        ),
        docLink(
          "evidence/public/risks/residual-risks.md",
          "Public residual-risks register"
        ),
      ],
      residualRiskRefs: ["PUB-R02", "PUB-R03", "PUB-R08"],
    }),
    lane(6, "Public proof surfaces", {
      tests: {
        command: "npm run test:integration",
        level: "test_evidence",
      },
      controls: {
        srsRefs: ["G-3", "G-11"],
        level: "selected_control_partial",
        notes: "Public pages carry scope, safety, and evidence-strength caveats.",
      },
      links: [
        docLink("app/public/evidence-panel.html", "Static evidence panel"),
        docLink("docs/public/case-study.md", "Public case study"),
        docLink("docs/public/demo-script.md", "Demo script"),
      ],
      residualRiskRefs: ["PUB-R05", "PUB-R07"],
    }),
    lane(7, "Verification and release review", {
      tests: {
        command: "npm run test:integration",
        level: "test_evidence",
      },
      controls: {
        srsRefs: ["G-1", "G-3", "G-11", "NFR-STD-4"],
        level: "process_evidence",
        notes: "Automated checks inform, but do not replace, the human release decision.",
      },
      links: [
        docLink("docs/public/verify-showcase.md", "Verification guide"),
        docLink(
          "evidence/public/tests/integration-run-summary.md",
          "Integration test summary"
        ),
        docLink(
          "evidence/public/tests/verify-run-summary.md",
          "Public verification summary"
        ),
      ],
      residualRiskRefs: ["PUB-R03", "PUB-R08"],
    }),
  ],
  reviewGates: [
    "Human-owned work item and acceptance criteria",
    "Implementation agent produces a bounded change",
    "Independent review and rework loop",
    "QA and automated verification",
    "Governance and public-claim review",
    "Human merge and release decision",
  ],
  controlsRollup: [
    {
      srsRef: "G-1",
      level: "selected_control_partial",
      relatedLanes: [2, 7],
      publicPointer: "Deterministic tests and curated verification summaries",
    },
    {
      srsRef: "G-2",
      level: "gap",
      relatedLanes: [1, 5],
      publicPointer: "Human gates are described; ledger persistence is outside the public slice",
    },
    {
      srsRef: "G-3",
      level: "selected_control_partial",
      relatedLanes: [1, 2, 6],
      publicPointer: "Compute-only scope, synthetic data, and public caveats",
    },
    {
      srsRef: "G-4",
      level: "planned",
      relatedLanes: [1],
      publicPointer: "Export and sharing behavior are outside this showcase slice",
    },
    {
      srsRef: "G-11",
      level: "selected_control_partial",
      relatedLanes: [4, 7],
      publicPointer: "Claim-safe copy and human publication review",
    },
    {
      srsRef: "NFR-STD-4",
      level: "process_evidence",
      relatedLanes: [5, 7],
      publicPointer: "Lifecycle, evidence taxonomy, and verification records",
    },
  ],
  residualRisks: [
    {
      id: "PUB-R01",
      summary: "Product decisions beyond the delivered showcase slice remain conditional.",
      relatedLanes: [1],
    },
    {
      id: "PUB-R02",
      summary: "The boundary between automated work and human decisions must remain explicit.",
      relatedLanes: [5],
    },
    {
      id: "PUB-R03",
      summary: "Selected-control evidence is partial and does not represent full standard coverage.",
      relatedLanes: [4, 5, 7],
    },
    {
      id: "PUB-R04",
      summary: "Export and share safety are not demonstrated in this release slice.",
      relatedLanes: [1],
    },
    {
      id: "PUB-R05",
      summary: "The hosting and platform choice for a public demo is not finalized.",
      relatedLanes: [6],
    },
    {
      id: "PUB-R06",
      summary: "The human-controlled paid and unpaid ledger is not implemented in the showcase.",
      relatedLanes: [1],
    },
    {
      id: "PUB-R07",
      summary: "Calculator wording must not imply in-app transfer or safekeeping of funds.",
      relatedLanes: [1, 2, 6],
    },
    {
      id: "PUB-R08",
      summary: "Every external claim requires accountable human review before release.",
      relatedLanes: [4, 5, 7],
    },
  ],
  testEvidence: {
    primaryCommand: "npm test",
    secondaryCommand: "npm run test:integration",
    workingDirectory: "app/",
    anchorLane: 2,
    level: "test_evidence",
  },
};
