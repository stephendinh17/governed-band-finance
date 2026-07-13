---

doc_id: gbf-public-selected-controls-v1
artifact_type: PUBLIC_EVIDENCE_SUMMARY
issued_at: 2026-06-28
status: APPROVED_FOR_PUBLICATION
scope: Public showcase selected-controls rollup (partial evidence only)
---

# Selected controls — public summary (partial evidence)

This rollup mirrors the matrix in [evidence-map.md](../evidence-map.md). It documents **selected** governance practices demonstrated in the public showcase, not full ISO/IEC 42001 coverage.

| Control ref | Control theme | Evidence level | Curated public pointer |
|---|---|---|---|
| G-1 | Reconciliation proof | `test_evidence` + `selected_control_partial` | **L2 + L7:** deterministic reconciliation, reference-oracle, and golden-vector tests under `app/lib/splitEngine/`; run `npm test` from `app/` |
| G-2 | Human-controlled ledger | `gap` | **L1:** explicitly outside the delivered showcase boundary; see PUB-R06 in [residual-risks.md](../risks/residual-risks.md) |
| G-3 | Calculate-only boundary | `selected_control_partial` | **L1 + L2 + L6:** scope statements, engine behavior, and calculator caveats consistently keep settlement off-app |
| G-4 | Export / share safety | `planned` | **L1:** deferred from the public showcase; output-safety design remains a residual item under PUB-R04 |
| G-11 | Claim-safe public copy | `summary_only` | **L4 + L7:** the approved copy bank, public caveats, and verification rules constrain external wording |
| NFR-STD-4 | Product AI vs SDLC AI | `process_evidence` | **L5 + L7:** curated role handoffs and human approval gates document AI-assisted delivery; the product runtime is not an AI agent |

**Not claimed:** certification, full compliance, audit pass, production readiness, money movement, banking, custody, or legal/tax/investment advice.
