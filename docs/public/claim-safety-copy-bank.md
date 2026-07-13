---
doc_id: gbf-public-claim-safety-copy-bank-v1
artifact_type: CLAIM_SAFETY_COPY_BANK
issued_at: 2026-07-13
status: APPROVED_FOR_PUBLIC_USE
security_classification: Public
scope: Approved wording for the public agentic SDLC showcase; not legal or financial advice.
---

# Claim-Safety Copy Bank

This document provides consistent wording for the Governed Band Finance public showcase. It keeps the product boundary, evidence boundary, and human-accountability model clear across the README, calculator, SDLC panel, and case study.

Use the snippet IDs when the same statement appears on more than one public surface.

## Approved positioning

| Snippet ID | Approved text |
|---|---|
| `GLOBAL-POSITIONING-01` | Governed Band Finance is a calculate-only gig-pay splitter for bands and crews. It uses synthetic scenarios to show transparent, rule-based split breakdowns. No funds are transferred, held, or disbursed inside the application; settlement happens outside the app. |

## Public language boundaries

Avoid wording that states or implies:

- certification, registration, or an external audit result;
- full conformance with a standard;
- guaranteed fairness, correctness, security, or risk elimination;
- immutable, tamper-proof, or cryptographically verified records;
- production readiness for a regulated financial service;
- in-app payment transfer, banking, or custody capability;
- tax, accounting, legal, or investment advice; or
- fully autonomous delivery without human accountability.

Negative boundary statements may name an excluded capability when needed for clarity. They must not imply that the capability exists elsewhere in the showcase.

## Safer replacement wording

| Risky framing | Approved replacement |
|---|---|
| “Guaranteed fair” | Each member sees a transparent, rule-based split breakdown derived from the configured rules and entered amounts. |
| “Certified correct” | Recorded reconciliation tests check split outputs against the configured rules and inputs. |
| “Immutable” or “tamper-proof” | Versioned repository history and review notes provide a reviewable sequence of changes; they are not cryptographic integrity evidence. |
| “Fully autonomous delivery” | Agents assisted with planning, implementation, testing, and documentation; humans retained merge, release, and public-claim decisions. |
| Broad real-world outcome promise | The showcase demonstrates behavior for its documented synthetic scenarios and recorded checks. |
| Tax or financial utility | This material is not tax, legal, or financial advice. |

## Standards and evidence boundary

The product example does not contain an end-user AI feature. AI is used in the software-development workflow.

Public materials may describe selected process controls, recorded tests, and human review gates. They must not present those artifacts as certification, registration, a complete standards assessment, or an external audit opinion.

Agent outputs are evidence inputs. People remain accountable for scope, merge, release, and public wording.

## Approved snippets by surface

### README

| Snippet ID | Approved text |
|---|---|
| `README-LEDE-01` | This repository is a public showcase of an AI-assisted SDLC applied to a calculate-only band-finance demo. It pairs a deterministic product slice with curated documentation, recorded checks, and explicit human review gates. |
| `README-NOT-CLAIM-01` | This showcase documents selected process and test evidence. It does not represent external attestation, a production financial service, or in-app payment processing. |

### Calculator

| Snippet ID | Approved text |
|---|---|
| `UI-BREAKDOWN-DISCLAIMER` | Amounts shown are calculated from the configured rules and inputs for transparency. They are not tax, legal, or financial advice. Reconciliation checks are deterministic tests against those rules, not a promise about every real-world dispute. |

### SDLC evidence panel

| Snippet ID | Approved text |
|---|---|
| `EVIDENCE-PANEL-CONTROLS` | This panel lists selected controls and supporting evidence from the governed SDLC. It is documentation of process choices - not a statement of certification, registration, or audit outcome. |
| `EVIDENCE-PANEL-SDLC` | Engineering work in this repo is AI-assisted under documented runbooks and human review gates. Agent outputs are evidence inputs; humans remain accountable for merge and release decisions. |

### Case study

| Snippet ID | Approved text |
|---|---|
| `CASE-STUDY-FRAMING-01` | Governed Band Finance illustrates how a small product slice can pair deterministic domain logic with claim-safe public storytelling and traceable delivery artifacts suitable for portfolio review. |
| `CASE-STUDY-RESIDUAL-01` | The delivered public slice is intentionally limited to the calculator and SDLC evidence surfaces. Broader product behavior remains outside the demonstrated scope. |

## Fixed reference strings

- **Calculate-only boundary:** No in-app fund transfer; settlement happens outside the application.
- **Evidence boundary:** Selected process and test evidence, not external attestation.
- **Human boundary:** Agents produce review inputs; humans decide merge, release, and public wording.

## Human sign-off

| Field | Value |
|---|---|
| reviewer_name | stephendinh17 (repository owner) |
| reviewer_role | Publication approver — human-in-the-loop sign-off |
| reviewed_at | 2026-07-13 |
| verdict | `APPROVED_FOR_PUBLIC_USE` |

Changes to approved snippets require renewed human review before publication.

## Public repository hygiene

Public copy should link only to reviewed public artifacts, including the explicitly labeled live issue demonstration. Earlier operational issues, detailed working specifications, raw model transcripts, operator material, credentials, and unfiltered run output remain outside the public showcase.

---

*Approved wording for the Governed Band Finance agentic SDLC showcase.*
