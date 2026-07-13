---
doc_id: gbf-public-design-summary-v1
artifact_type: PUBLIC-DESIGN-SUMMARY
issued_at: 2026-06-28
status: APPROVED_FOR_PUBLICATION
security_classification: Public
---

# Governed Band Finance — Public Design Summary

## Showcase intent

Governed Band Finance is a bounded public example of an AI-assisted software-development lifecycle with explicit human review gates. It pairs a small, inspectable calculator with curated documentation and verification evidence so reviewers can examine both the product slice and the process used to create it.

The showcase is intentionally narrow. It is a learning artifact, not a product release or an authorization to deploy a financial service.

## Product slice

The delivered public slice is a calculate-only gig-pay splitter for bands and crews. It:

- uses synthetic scenarios rather than real personal data;
- applies an expense-first split with a visible bandleader cut and separate tips handling;
- calculates in integer minor units and reconciles member shares to the gig total;
- presents the configured rules, intermediate totals, and final allocations in a browser UI; and
- keeps settlement outside the application.

The showcase does not initiate, hold, or disburse funds. Payment tracking, accounts, exports, encrypted storage, and other broader product concepts are outside the delivered public slice.

## Engineering design

The public implementation centers on a pure TypeScript split engine. Keeping the calculation separate from the interface makes the core rules easier to test and review.

Key design choices include:

1. **Deterministic arithmetic** — monetary values use integer minor units rather than floating-point calculations.
2. **Explicit allocation order** — shared expenses, bandleader cut, member weights, and tips are handled as visible stages.
3. **Deterministic reconciliation** — remainder allocation follows a stable rule so repeated runs with the same inputs produce the same result.
4. **Synthetic fixtures** — named scenarios exercise success, edge, and deficit states without exposing real financial data.
5. **Static showcase surfaces** — the calculator and SDLC panel can be served locally and reviewed without a backend service.

## Agentic delivery design

The development workflow separates agent execution from human accountability:

```text
Human sets scope and claim boundaries
                ↓
Agents decompose, implement, test, and document
                ↓
Automated checks produce review inputs
                ↓
Human reviews merge, release, and public claims
```

Agent outputs are treated as inputs to review, not as approval. The public narrative focuses on artifacts a reviewer can inspect: source code, tests, concise design notes, verification summaries, screenshots, and clearly stated limitations.

## Verification approach

The verification set is designed to answer a small number of concrete questions:

- Do split results satisfy reconciliation invariants for the configured rules and inputs?
- Do synthetic scenarios exercise the intended calculator states?
- Do the public browser surfaces load and display the expected content?
- Does published copy stay inside the stated product and evidence boundaries?
- Are screenshots and summaries tied to a specific recorded verification pass?

Recorded results are time-bounded evidence for the tested revision. They are not a guarantee about later changes or every real-world scenario.

## Publication boundary

The public showcase includes curated summaries, application code, tests, screenshots, and verification results. Detailed working specifications, raw agent transcripts, operator material, credentials, and unfiltered run output remain outside the public narrative.

This boundary keeps the showcase inspectable without presenting internal working material as public evidence.

## Public claim boundaries

Public descriptions may say that the repository demonstrates:

- a calculate-only payout-splitting example;
- deterministic, rule-based reconciliation against synthetic inputs;
- an AI-assisted SDLC with human review gates; and
- selected process and test evidence suitable for portfolio review.

Public descriptions must not imply certification, an external audit result, guaranteed correctness, legal or financial advice, production readiness, or in-app payment capability.

---

*Public design summary for the Governed Band Finance agentic SDLC showcase.*
