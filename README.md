---
doc_id: gbf-public-readme-v1
artifact_type: PUBLIC_README
issued_at: 2026-07-13
status: APPROVED_FOR_PUBLICATION
security_classification: Public
---

# Governed Band Finance

> Wording follows the public claim-safety copy bank (`APPROVED_FOR_PUBLIC_USE`); not legal advice.

<!-- snippet_id: README-LEDE-01 -->

This repository is a public showcase of an AI-assisted SDLC applied to a calculate-only band-finance demo. It pairs a deterministic product slice with curated documentation, recorded checks, and explicit human review gates.

The showcase pairs **band payout reconciliation** (deterministic split engine, synthetic demo data, tests) with **SDLC evidence** (public docs, evidence map, lifecycle playbook) suitable for portfolio review.

## What this is

- A **governed public showcase** for transparent gig-pay splitting and engineering-governance storytelling.
- Runnable **SplitEngine** logic under [`app/lib/splitEngine/`](app/lib/splitEngine/) with Jest tests in the [`app/`](app/) package.
- Public design distill, copy bank, synthetic fixtures documentation, and an evidence taxonomy aligned to curated delivery lanes.

<!-- snippet_id: GLOBAL-POSITIONING-01 -->

Governed Band Finance is a calculate-only gig-pay splitter for bands and crews. It uses synthetic scenarios to show transparent, rule-based split breakdowns. No funds are transferred, held, or disbursed inside the application; settlement happens outside the app.

## What this repo does not claim

<!-- snippet_id: README-NOT-CLAIM-01 -->

This showcase documents selected process and test evidence. It does not represent external attestation, a production financial service, or in-app payment processing.

## Quick start

From the repository root:

```bash
cd app
npm install
npm test
```

Optional type check: `npm run typecheck` in `app/`. Browser integration checks are available with `npm run test:integration` in `app/`. The root verifier runs unit tests, integration regression, public boundary checks, claim-safety checks, and screenshot readiness.

## Public documentation

| Document | Path |
| --- | --- |
| Design summary (distilled intent) | [docs/public/design-summary.md](docs/public/design-summary.md) |
| Claim-safety copy bank | [docs/public/claim-safety-copy-bank.md](docs/public/claim-safety-copy-bank.md) |
| Synthetic fixtures | [docs/public/synthetic-fixtures.md](docs/public/synthetic-fixtures.md) |
| GitHub lifecycle playbook | [docs/public/github-lifecycle-playbook.md](docs/public/github-lifecycle-playbook.md) |
| Portfolio case study | [docs/public/case-study.md](docs/public/case-study.md) |

## Evidence and delivery chain

| Resource | Path |
| --- | --- |
| Evidence map | [evidence/public/evidence-map.md](evidence/public/evidence-map.md) |
| Evidence README | [evidence/public/README.md](evidence/public/README.md) |
| Residual risks | [evidence/public/risks/residual-risks.md](evidence/public/risks/residual-risks.md) |
| Selected controls summary | [evidence/public/controls/selected-controls-summary.md](evidence/public/controls/selected-controls-summary.md) |
| Integration run summary | [evidence/public/tests/integration-run-summary.md](evidence/public/tests/integration-run-summary.md) |
| Verification run summary | [evidence/public/tests/verify-run-summary.md](evidence/public/tests/verify-run-summary.md) |

## Public demo surfaces

Serve `app/public/` as the web root, then open:

| Surface | Local URL |
| --- | --- |
| Calculator showcase | `http://127.0.0.1:3456/showcase/calculator/` |
| SDLC evidence panel | `http://127.0.0.1:3456/evidence-panel.html` |

Use [docs/public/demo-script.md](docs/public/demo-script.md) for the replay path and [evidence/public/screenshots/](evidence/public/screenshots/) for captured desktop/mobile proof images.

## How the agentic SDLC team worked

The public trail combines a live, public-safe GitHub issue demonstration with curated evidence artifacts around this delivery pattern:

1. A human-owned work item defines scope, acceptance criteria, and publication boundaries.
2. An implementation agent produces the bounded code or documentation change.
3. Review and QA roles record findings; rejected work returns for rework.
4. Verification runs executable tests and public-boundary checks.
5. A human retains merge, release, and public-claim decisions.

The [public issue tracker](https://github.com/stephendinh17/governed-band-finance/issues), [lifecycle playbook](docs/public/github-lifecycle-playbook.md), [evidence map](evidence/public/evidence-map.md), and [case study](docs/public/case-study.md) document this sequence. The tracker contains the explicitly labeled live demonstration run. Raw model transcripts, internal run metadata, and private working artifacts are intentionally excluded.

### Issue-record authorship and scope

Issues and comments are posted through one repository-owner account. `agent:*` labels and `Agent role` comment headings identify the specialized software-agent role responsible for each contribution; the roles are not separate people or independent GitHub accounts.

The public-demo issues record genuine work performed during public-release preparation on 2026-07-13. They are explicitly labeled as a live demonstration and are not a reconstruction of the product's earlier private development history. Earlier operational issues are withheld as whole records rather than edited or recreated for publication. The tracker demonstrates the orchestration pattern; it is not a complete operational archive.

<!-- snippet_id: EVIDENCE-PANEL-SDLC -->

Engineering work in this repo is AI-assisted under documented runbooks and human review gates. Agent outputs are evidence inputs; humans remain accountable for merge and release decisions.

## Public vs private boundary

Publication follows [evidence/public/evidence-map.md](evidence/public/evidence-map.md) `publication_boundary`. **Do not** copy non-public trees into the public showcase. Excluded categories include:

| Category | Examples (glob intent) |
| --- | --- |
| Operator working material | Private coordination notes and unreviewed drafts |
| Full internal design packs | Requirements, architecture, detailed design, and internal test strategy |
| Execution records | Raw agent transcripts, run metadata, and diagnostic logs |
| Business collateral | Commercial offers, pricing, and unpublished social assets |
| Secrets | Environment files and credentials |

Product narrative here is a **distilled summary** only — not a paste of internal specification documents.

## Verification

From the repository root, run the public showcase verification orchestrator (tests, publication boundary, claim-safe copy scan). See [docs/public/verify-showcase.md](docs/public/verify-showcase.md) for hard vs soft gates and evidence output.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify-public-showcase.ps1
```

## Showcase status

| Area | Status |
| --- | --- |
| Split engine + tests | Available under `app/lib/splitEngine/` |
| Public docs + evidence map | Available |
| Calculator UI shell | Available under `app/public/showcase/calculator/` |
| SDLC evidence panel UI | Available under `app/public/evidence-panel.html` |
| Browser integration regression | Available via `npm run test:integration`; summarized in public test evidence |
| Screenshots | Available under `evidence/public/screenshots/` |

## Copy traceability

| snippet_id | Surface |
| --- | --- |
| README-LEDE-01 | Opening lede |
| README-NOT-CLAIM-01 | What this repo does not claim |
| GLOBAL-POSITIONING-01 | Calculate-only boundary |
| EVIDENCE-PANEL-SDLC | AI-assisted SDLC boundary |

---

*Public showcase README — publication approved by the repository owner; claim boundaries remain in force.*
