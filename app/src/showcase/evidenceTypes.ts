export type EvidenceLevel =
  | "selected_control_partial"
  | "test_evidence"
  | "process_evidence"
  | "summary_only"
  | "planned"
  | "not_applicable"
  | "gap";

export interface PublicLink {
  label: string;
  href: string;
}

export interface SdlcLaneRow {
  laneNumber: number;
  title: string;
  tests: { command?: string; level: EvidenceLevel };
  controls: { srsRefs: string[]; level: EvidenceLevel; notes?: string };
  publicLinks: PublicLink[];
  residualRiskRefs: string[];
}

export interface ControlRollupRow {
  srsRef: string;
  level: EvidenceLevel;
  relatedLanes: number[];
  publicPointer: string;
}

export interface ResidualRiskRow {
  id: string;
  summary: string;
  relatedLanes: number[];
}

export interface ClaimSafeBanner {
  snippetId: "EVIDENCE-PANEL-CONTROLS" | "EVIDENCE-PANEL-SDLC";
  approvedText: string;
}

export interface PublicEvidenceSnapshot {
  issuedAt: string;
  repo: "stephendinh17/governed-band-finance";
  snapshotLabel: "curated public evidence";
  publicationBoundaryNote: string;
  retrospectiveNote: string;
  claimBanners: ClaimSafeBanner[];
  deliveryLanes: SdlcLaneRow[];
  reviewGates: string[];
  controlsRollup: ControlRollupRow[];
  residualRisks: ResidualRiskRow[];
  testEvidence: {
    primaryCommand: "npm test";
    secondaryCommand: "npm run test:integration";
    workingDirectory: "app/";
    anchorLane: number;
    level: EvidenceLevel;
  };
}

export interface EvidencePanelModel {
  snapshot: PublicEvidenceSnapshot;
  sections: {
    banners: ClaimSafeBanner[];
    deliveryLanes: SdlcLaneRow[];
    reviewGates: string[];
    tests: PublicEvidenceSnapshot["testEvidence"];
    controls: ControlRollupRow[];
    artifactLinks: PublicLink[];
    residualRisks: ResidualRiskRow[];
    lifecyclePointer: PublicLink;
  };
}
