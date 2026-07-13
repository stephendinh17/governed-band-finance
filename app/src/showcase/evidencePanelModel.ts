import type {
  EvidencePanelModel,
  PublicEvidenceSnapshot,
  PublicLink,
  SdlcLaneRow,
} from "./evidenceTypes";
import { PUBLIC_EVIDENCE_SNAPSHOT } from "./publicEvidenceSnapshot";

function dedupeLinks(links: PublicLink[]): PublicLink[] {
  const seen = new Set<string>();
  const output: PublicLink[] = [];
  for (const link of links) {
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    output.push(link);
  }
  return output;
}

function collectArtifactLinks(rows: SdlcLaneRow[]): PublicLink[] {
  return dedupeLinks(rows.flatMap((row) => row.publicLinks));
}

export function buildEvidencePanelModel(
  snapshot: PublicEvidenceSnapshot = PUBLIC_EVIDENCE_SNAPSHOT
): EvidencePanelModel {
  const deliveryLanes = [...snapshot.deliveryLanes].sort(
    (a, b) => a.laneNumber - b.laneNumber
  );
  const lifecyclePointer: PublicLink = {
    label: "Public lifecycle playbook",
    href: "docs/public/github-lifecycle-playbook.md",
  };

  return {
    snapshot,
    sections: {
      banners: snapshot.claimBanners,
      deliveryLanes,
      reviewGates: snapshot.reviewGates,
      tests: snapshot.testEvidence,
      controls: snapshot.controlsRollup,
      artifactLinks: dedupeLinks([
        ...collectArtifactLinks(deliveryLanes),
        {
          label: "Evidence map (registry)",
          href: "evidence/public/evidence-map.md",
        },
        lifecyclePointer,
      ]),
      residualRisks: snapshot.residualRisks,
      lifecyclePointer,
    },
  };
}
