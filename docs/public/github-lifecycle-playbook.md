---
doc_id: gbf-public-github-lifecycle-playbook-v1
artifact_type: PUBLIC-LIFECYCLE-PLAYBOOK
issued_at: 2026-07-13
status: APPROVED_FOR_PUBLICATION
security_classification: Public
---

# GitHub Lifecycle Playbook for the Governed Showcase

## Purpose

This playbook describes the review lifecycle used for AI-assisted work in the Governed Band Finance showcase. GitHub work items provide a readable delivery timeline, while source code, tests, verification summaries, and public documentation provide the evidence a reviewer can inspect.

This playbook is a sanitized description of the workflow. The [public issue tracker](https://github.com/stephendinh17/governed-band-finance/issues) contains a live demonstration run performed during public-release preparation. It is not a reconstruction of earlier private development history; earlier operational issues remain withheld as whole records. Agent roles are workflow metadata, and repository activity is submitted through the repository owner's account.

The calculator itself does not contain an AI feature. AI is used in the software-development workflow, with people retaining responsibility for scope, merge, release, and public claims.

## Operating boundary

| Layer | Showcase use | Boundary |
|---|---|---|
| Product | Calculate-only payout-splitting example | No in-app transfer or settlement capability |
| Delivery | Agents help plan, implement, test, and document | Agent output is not approval |
| Governance | Humans review consequential decisions and public wording | No autonomous merge or publication |
| Evidence | Curated artifacts show what was checked | No certification or external audit claim |

## Lifecycle

```mermaid
stateDiagram-v2
  [*] --> Todo
  Todo --> InProgress: scope accepted
  InProgress --> Review: implementation and evidence ready
  Review --> InProgress: changes requested
  Review --> Done: human approval
  Done --> [*]
```

| State | Meaning |
|---|---|
| **Todo** | The objective, boundaries, and acceptance criteria are recorded. |
| **In Progress** | Agents or developers are implementing, testing, documenting, or addressing review feedback. |
| **Review** | The change and its supporting evidence are ready for human assessment. |
| **Done** | A human reviewer has accepted the result for the stated scope. |

Moving an item to Done means only that its recorded acceptance criteria were reviewed. It does not imply production readiness or approval beyond that item.

## Responsibilities

### Human scope owner

- defines the bounded objective and public-claim limits;
- resolves material ambiguity that would change the intended outcome; and
- decides whether the work may proceed to review.

### Delivery agents

- decompose the objective into reviewable changes;
- implement code and documentation within the agreed scope;
- run relevant checks and report failures or limitations; and
- revise the work when review identifies a gap.

### Automated checks

- exercise deterministic calculations and browser behavior;
- check selected publication and claim boundaries; and
- produce repeatable inputs for human review.

### Human reviewer

- examines the change, test results, and stated limitations;
- requests rework when evidence is insufficient;
- approves or rejects merge and release; and
- owns the final public wording.

## Evidence expected at each stage

| Stage | Minimum review material |
|---|---|
| Scope | Objective, acceptance criteria, exclusions, and claim boundaries |
| Implementation | Focused code or documentation changes with a concise explanation |
| Verification | Relevant test results, browser checks, and known limitations |
| Review | Human decision with any required follow-up recorded |
| Publication | Curated public artifacts and an explicit statement of scope |

Evidence should be proportional to the risk and complexity of the change. A small documentation update does not need the same proof as a calculation-engine change.

## Public record principles

Public lifecycle notes should be concise and understandable without access to internal working material. They should identify:

- what changed;
- what was checked;
- what passed or failed;
- who made the human decision; and
- what remains outside the demonstrated scope.

Repository history and timestamped review notes provide a reviewable sequence of events. They are not described as cryptographic integrity evidence, immutable records, or protection against tampering.

## Publication boundary

The public timeline links only to curated source, documentation, tests, screenshots, and verification summaries. Detailed working specifications, raw agent transcripts, operator notes, credentials, and unfiltered run output remain outside the public showcase.

## Related public documents

- [Claim-safety copy bank](./claim-safety-copy-bank.md)
- [SDLC evidence panel](./sdlc-evidence-panel.md)
- [Public evidence overview](../../evidence/public/README.md)

---

*Public playbook for a governed, AI-assisted delivery lifecycle with human review gates.*
