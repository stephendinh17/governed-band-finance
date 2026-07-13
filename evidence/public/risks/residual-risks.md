# Residual risks (public register)

Public-safe summaries only. This register covers product and delivery risks; private working artifacts are not reproduced here.

| ID | Risk | Delivery lane | Public-safe treatment |
|---|---|---|---|
| PUB-R01 | Upstream product decisions remain conditional beyond the delivered showcase slice | **L1 — Scope and boundaries** | Delivered behavior is separated from future intent in `docs/public/design-summary.md` |
| PUB-R02 | The boundary between automated delivery work and accountable human decisions must remain explicit | **L5 — Lifecycle discipline** | The lifecycle playbook describes role handoffs and human merge, release, and public-claim gates |
| PUB-R03 | Selected-control evidence is narrower than full framework coverage | **L4 + L5 + L7** | Evidence is labelled `selected_control_partial`, `summary_only`, `planned`, or `gap` rather than presented as attestation |
| PUB-R04 | Export and share safety is not demonstrated in the public showcase | **L1 — Scope and boundaries** | Retained as `planned`; no export-safety outcome is claimed |
| PUB-R05 | A permanent public hosting path has not been finalized | **L6 — Public proof surfaces** | Local static demo instructions are available; hosted-demo readiness remains open |
| PUB-R06 | The human-controlled paid/unpaid ledger is not implemented in the showcase | **L1 — Scope and boundaries** | Retained as a product gap; calculator results do not imply settlement state |
| PUB-R07 | Engine and calculator wording must not imply in-app transfer or safekeeping of funds | **L1 + L2 + L6** | Calculate-only behavior is reinforced through tests, UI caveats, and scope statements |
| PUB-R08 | Every external claim requires accountable human review | **L4 + L5 + L7** | Automated output cannot authorize attestation, regulated-service, or release-readiness claims |

Cross-reference: [evidence-map.md](../evidence-map.md) control taxonomy and publication boundary.
