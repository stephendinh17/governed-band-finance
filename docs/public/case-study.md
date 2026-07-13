---
doc_id: gbf-public-case-study-v1
artifact_type: PUBLIC_CASE_STUDY
issued_at: 2026-07-13
status: APPROVED_FOR_PUBLICATION
security_classification: Public
---

# Case study — Governed Band Finance

> Wording follows the public claim-safety copy bank (`APPROVED_FOR_PUBLIC_USE`); not legal advice.

<!-- snippet_id: CASE-STUDY-FRAMING-01 -->

Governed Band Finance illustrates how a small product slice can pair deterministic domain logic with claim-safe public storytelling and traceable delivery artifacts suitable for portfolio review.

## Problem

Band leaders reconcile gig income across members, shared expenses, leader cuts, and tips. Spreadsheets hide rules; disputes erode trust. The product direction keeps **settlement outside the app** while making splits **deterministic and explainable** — a narrow domain where integer reconciliation and transparent formulas matter.

## Approach — governed SDLC on a small surface

The team treated the repo as a **public showcase**, not a stealth product launch:

1. **Requirements distilled** into [design-summary.md](design-summary.md) — intent without publishing full internal spec trees.
2. **Claim-safe copy** centralized in [claim-safety-copy-bank.md](claim-safety-copy-bank.md) with snippet IDs traced to requirements guardrails.
3. **Evidence taxonomy** in [evidence/public/evidence-map.md](../../evidence/public/evidence-map.md) linking delivery lanes, tests, controls, and publication boundaries.
4. **Lifecycle discipline** via [github-lifecycle-playbook.md](github-lifecycle-playbook.md) — a recorded sequence from work-item definition through human sign-off.

<!-- snippet_id: EVIDENCE-PANEL-SDLC -->

Engineering work in this repo is AI-assisted under documented runbooks and human review gates. Agent outputs are evidence inputs; humans remain accountable for merge and release decisions.

## Build highlights

### Split engine (delivered)

The **SplitEngine** (`computeSplit`) performs deterministic integer apportionment with an expense-first waterfall, separate tips handling, and reconciliation so member shares sum to gig gross. Implementation and tests live under [`app/lib/splitEngine/`](../../app/lib/splitEngine/); the public evidence map records the corresponding delivery lane.

### Synthetic fixtures (delivered)

Demo scenarios are documented in [synthetic-fixtures.md](synthetic-fixtures.md) with TypeScript fixtures under `app/src/data/syntheticFixtures.ts` for repeatable breakdown examples without real PII.

### Public docs and evidence (delivered)

- Design summary, copy bank, lifecycle playbook, synthetic fixtures doc
- Evidence README, residual risks, selected controls summary
- This case study and the root [README.md](../../README.md)

### UI and operator surfaces (delivered for public showcase)

Calculator shell and SDLC evidence panel UI slices are now available as static public demo surfaces:

- `app/public/showcase/calculator/index.html` - branded calculate-only payout reconciliation showcase.
- `app/public/evidence-panel.html` - styled SDLC evidence panel with curated delivery-lane traceability.
- `evidence/public/screenshots/` - desktop and mobile captures for the calculator and evidence panel.

The UI is still a public showcase slice, not a production app. Ledger, export, encryption, account, and settlement behaviors remain **design intent** until corresponding app routes and human gates land.

## Calculate-only product boundary

<!-- snippet_id: GLOBAL-POSITIONING-01 -->

Governed Band Finance is a calculate-only gig-pay splitter for bands and crews. It uses synthetic scenarios to show transparent, rule-based split breakdowns. No funds are transferred, held, or disbursed inside the application; settlement happens outside the app.

## Evidence chain

| Artifact | Role |
| --- | --- |
| [evidence-map.md](../../evidence/public/evidence-map.md) | Delivery-lane registry, test/control levels, publication boundary |
| [evidence/public/README.md](../../evidence/public/README.md) | How to read the evidence tree |
| [residual-risks.md](../../evidence/public/risks/residual-risks.md) | Curated product and publication risks |
| [selected-controls-summary.md](../../evidence/public/controls/selected-controls-summary.md) | Selected SDLC controls - documentation, not attestation |
| [integration-run-summary.md](../../evidence/public/tests/integration-run-summary.md) | Browser integration regression evidence for calculator and evidence panel |
| [verify-run-summary.md](../../evidence/public/tests/verify-run-summary.md) | Root verifier result covering tests, private guard, claim safety, and screenshot readiness |

**Live public delivery demonstration:** the lifecycle playbook records the public pattern as work-item definition → implementation → review/rework → QA and verification → human sign-off. The evidence map links each public lane to inspectable repository artifacts, while the [public issue tracker](https://github.com/stephendinh17/governed-band-finance/issues) records a genuine, explicitly labeled demonstration run performed during public-release preparation. Earlier operational issues and internal execution metadata remain outside the publication boundary; the demonstration is not presented as reconstructed development history.

## Residual gates

<!-- snippet_id: CASE-STUDY-RESIDUAL-01 -->

The delivered public slice is intentionally limited to the calculator and SDLC evidence surfaces. Broader product behavior remains outside the demonstrated scope.

Outstanding themes include public hosting, export and share safety, and deeper human-in-the-loop ledger evidence. See the public residual-risk register linked from the evidence map.

## Public vs private boundary

Readers should rely on **public** paths only. The evidence map publication boundary excludes private coordination material, full internal design packs, raw execution records, commercial collateral, and secrets. This narrative summarizes design intent without reproducing the internal source corpus.

## Copy traceability

| snippet_id | Section |
| --- | --- |
| CASE-STUDY-FRAMING-01 | Opening framing |
| CASE-STUDY-RESIDUAL-01 | Residual gates |
| GLOBAL-POSITIONING-01 | Calculate-only boundary |
| EVIDENCE-PANEL-SDLC | AI-assisted SDLC |

---

*Public case study — publication approved by the repository owner; claim boundaries remain in force.*
