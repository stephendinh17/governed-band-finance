---
doc_id: gbf-public-sdlc-evidence-panel-v1
artifact_type: PUBLIC_DOC
issued_at: 2026-06-28
status: APPROVED_FOR_PUBLICATION
security_classification: Public
---

# SDLC Evidence Panel

## Purpose

The Governed Band Finance showcase includes a static panel that explains how AI-assisted delivery artifacts move through human review. It gives reviewers a curated view of the process without exposing internal working material or presenting the panel as an assurance report.

## Where to view

When the public showcase is served locally, open:

`http://127.0.0.1:3456/evidence-panel.html`

The panel is a static snapshot committed with the showcase. It is not a live governance system or a live feed from external services.

## What the panel shows

- the bounded stages of the delivery lifecycle;
- the separation between agent work and human decisions;
- summaries of unit and browser verification;
- selected process controls and known limitations;
- repository paths to curated public documentation; and
- the calculate-only boundary of the product example.

## How to interpret it

The panel helps a reviewer answer four questions:

1. What work was placed inside the agent-assisted loop?
2. Which decisions remained human responsibilities?
3. What checks were recorded for the showcased revision?
4. What does the evidence explicitly not demonstrate?

Agent outputs are review inputs. Humans remain accountable for merge, release, and public wording.

## Evidence boundary

The panel summarizes selected process and test evidence. It does not establish certification, an external audit result, legal compliance, guaranteed correctness, or production readiness.

Detailed specifications, raw agent transcripts, operator material, credentials, and unfiltered run output are excluded from the public panel.

## Related public documents

- [Lifecycle playbook](./github-lifecycle-playbook.md)
- [Claim-safety copy bank](./claim-safety-copy-bank.md)
- [Public evidence overview](../../evidence/public/README.md)

---

*Curated process documentation for the Governed Band Finance agentic SDLC showcase.*
