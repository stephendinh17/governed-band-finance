---
doc_id: gbf-public-demo-script-v1
artifact_type: DEMO_SCRIPT
issued_at: 2026-06-28
status: APPROVED_FOR_PUBLICATION
security_classification: Public
---

# Public Showcase Demo Script

## Purpose

This script presents two public surfaces:

1. **Calculator showcase** — a calculate-only, rule-based gig-pay split using synthetic scenarios.
2. **SDLC evidence panel** — a curated explanation of the AI-assisted delivery process and its human review gates.

The demo is a learning and portfolio artifact. It does not represent a production financial service, external attestation, or an audit outcome.

## Prepare the showcase

Use Node.js 20 and install the application dependencies:

```bash
cd app
npm ci
```

Refresh both static surfaces before presenting or capturing images:

```bash
npm run build:showcase
npm run sync:evidence-panel
```

Optional verification:

```bash
npm test
npm run test:integration
```

Recorded verification results apply to the tested commit or declared working-tree state. Re-run the checks after relevant changes.

## Serve the public pages

From the repository root, serve the public application directory over HTTP:

```bash
npx --yes serve app/public -l 3456
```

Open:

- Calculator: `http://127.0.0.1:3456/showcase/calculator/`
- SDLC evidence panel: `http://127.0.0.1:3456/evidence-panel.html`

## Calculator walkthrough

1. Open the calculator and confirm that a synthetic scenario is visible.
2. Point out the configured gross amount, expenses, bandleader cut, tips, and member weights.
3. Show the calculated allocations and reconciliation total.
4. Change the scenario to demonstrate a different valid or deficit state.
5. Close with the product boundary: the showcase calculates a breakdown, but settlement happens outside the application.

Suggested narration:

> The calculator uses transparent rules and integer arithmetic so the displayed allocations reconcile to the configured total. All scenarios are synthetic. The showcase does not initiate, hold, or disburse funds.

## SDLC panel walkthrough

1. Open the SDLC evidence panel.
2. Explain the lifecycle from bounded scope through agent execution, automated checks, and human review.
3. Show the summaries of verification evidence and known limitations.
4. Emphasize that agent output is an input to review; people remain responsible for merge, release, and public wording.
5. Close with the evidence boundary: the panel documents selected process choices and test results, not certification or production readiness.

Suggested narration:

> The product slice is intentionally small so the delivery process can be inspected. The panel shows what agents handled, what checks were recorded, where humans retained decision authority, and what the public evidence does not claim.

## Suggested presentation sequence

For a short walkthrough:

1. Open with the question: “Can agents carry a bounded development loop and still leave a trail a human can review?”
2. Demonstrate one calculator scenario.
3. Switch to the evidence panel and show the agent/human boundary.
4. End with the recorded limitations and invite the reviewer to inspect the repository.

## Screenshot capture

Capture images only after refreshing both static surfaces and confirming that their content loads correctly.

| Surface | Viewport |
|---|---|
| Calculator, desktop | 1280 × 720 |
| Calculator, mobile | 390 × 844 |
| Evidence panel, desktop | 1280 × 720 |
| Evidence panel, mobile | 390 × 844 |

Use PNG output and keep images aligned with the same tested state as the supporting verification summaries.

The mobile evidence-panel image uses a 390 × 844 viewport and full-page capture, so its PNG is taller than the viewport.

## Publication checklist

- Use only synthetic data.
- Confirm the public repository link works while signed out.
- Present recorded checks as time-bounded evidence, not guarantees.
- Link only to curated public documentation and evidence.
- Exclude detailed working specifications, raw agent transcripts, operator material, credentials, and unfiltered run output.
- Keep the calculate-only and human-review boundaries visible.

---

*Public walkthrough for the Governed Band Finance agentic SDLC showcase.*
