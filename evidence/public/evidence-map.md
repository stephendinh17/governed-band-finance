---
doc_id: gbf-public-evidence-map-v2
artifact_type: PUBLIC_EVIDENCE_MAP
issued_at: 2026-07-13
status: APPROVED_FOR_PUBLICATION
security_classification: Public
scope: Curated evidence map for the Governed Band Finance agentic SDLC showcase.
---

# Evidence map — curated public delivery trail

This map links public delivery lanes to inspectable repository artifacts. It intentionally excludes raw agent transcripts, internal run metadata, full design packs, commercial collateral, and unpublished marketing material.

## How to read the showcase

The repository demonstrates a bounded delivery sequence:

```text
Human-owned work item
  → implementation agent
  → review and rework
  → QA and verification
  → governance and claim review
  → human merge and release decision
```

Role-labelled agent outputs are evidence inputs. They do not authorize their own publication.

## Evidence levels

| Level | Meaning |
| --- | --- |
| `test_evidence` | Executable checks with a recorded result |
| `process_evidence` | Public artifact showing a delivery or review step |
| `selected_control_partial` | Evidence relevant to a selected control, without organization-wide coverage |
| `summary_only` | Curated description rather than raw source material |
| `planned` | Explicitly deferred or not demonstrated in this showcase |
| `gap` | Known missing evidence or capability |

## Curated delivery lanes

| Lane | Public outcome | Agentic SDLC evidence | Public artifacts | Level |
| --- | --- | --- | --- | --- |
| L1 — Scope and boundaries | Calculate-only showcase scope and public/private boundary | Human-owned scope, claim constraints, and release caveats | [`README.md`](../../README.md), [`design-summary.md`](../../docs/public/design-summary.md) | `summary_only` |
| L2 — Deterministic engine | Integer payout reconciliation | Implemented module, reviewable tests, golden fixtures | [`app/lib/splitEngine/`](../../app/lib/splitEngine/), `npm test` | `test_evidence` |
| L3 — Synthetic scenarios | Repeatable demonstrations without live gig data | Fixture authoring plus validation tests | [`synthetic-fixtures.md`](../../docs/public/synthetic-fixtures.md), [`syntheticFixtures.ts`](../../app/src/data/syntheticFixtures.ts) | `test_evidence` |
| L4 — Claim discipline | Consistent public wording and explicit limitations | Governance review inputs plus automated copy checks | [`claim-safety-copy-bank.md`](../../docs/public/claim-safety-copy-bank.md), [`verify-showcase.md`](../../docs/public/verify-showcase.md) | `selected_control_partial` |
| L5 — Lifecycle discipline | Defined transitions from work item to human sign-off | Role separation, rejection/rework path, human approval gate | [`github-lifecycle-playbook.md`](../../docs/public/github-lifecycle-playbook.md) | `process_evidence` |
| L6 — Public proof surfaces | Calculator and evidence-panel demonstrations | UI implementation, static rendering, responsive captures | [`app/public/showcase/calculator/`](../../app/public/showcase/calculator/), [`app/public/evidence-panel.html`](../../app/public/evidence-panel.html), [`screenshots/`](./screenshots/) | `process_evidence` |
| L7 — Verification | Unit, browser, boundary, and claim checks | Repeatable local and CI commands with sanitized summaries | [`integration-run-summary.md`](./tests/integration-run-summary.md), [`verify-run-summary.md`](./tests/verify-run-summary.md), [`verify.yml`](../../.github/workflows/verify.yml) | `test_evidence` |

## Selected-control view

| Reference | Level | Public pointer |
| --- | --- | --- |
| G-1 — reconciliation | `selected_control_partial` | Engine tests and browser regression exercise exact totals |
| G-2 — human-controlled ledger | `gap` | Ledger persistence is outside this public slice |
| G-3 — calculate-only boundary | `selected_control_partial` | Scope copy, synthetic fixtures, and UI caveats |
| G-4 — export/share safety | `planned` | Export workflows are not demonstrated |
| G-11 — public claim discipline | `selected_control_partial` | Copy bank, negative scans, and human release decision |
| NFR-STD-4 — product AI vs SDLC AI | `process_evidence` | Lifecycle playbook distinguishes the deterministic runtime from AI-assisted delivery |

These references are project-level control labels used for the showcase. They are not a substitute for an organization-wide AI management system assessment.

## Publication boundary

Public evidence may contain curated source code, tests, screenshots, and reviewed summaries. It must exclude:

- private coordination notes and unreviewed drafts;
- full internal requirements, architecture, and detailed-design packs;
- raw prompts, agent transcripts, execution metadata, and diagnostic logs;
- commercial offers, pricing, buyer segmentation, and unpublished social collateral;
- credentials, environment files, and other secrets;
- personal or live customer data.

## Public verification commands

From `app/`:

```text
npm test
npm run typecheck
npm run test:integration
```

From the repository root:

```text
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify-public-showcase.ps1
```

The public run summaries record outcomes without publishing workstation paths or raw command traces.

## Residual risks

See [`risks/residual-risks.md`](./risks/residual-risks.md) for the curated public register.

---

*Selected-control partial and process evidence only. The human owner remains accountable for publication and release decisions.*
