---
doc_id: gbf-public-verify-run-summary-v2
artifact_type: VERIFICATION_RUN_SUMMARY
issued_at: 2026-07-13T15:07:19Z
status: RECORDED
scope: public showcase local verification
---

# Public showcase verification run

- run_at_utc: 2026-07-13T15:07:19Z
- git_base_commit: b6858a7
- working_tree_state: clean
- tracked_diff_sha256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855

| Phase | Status | Detail |
| --- | --- | --- |
| npm_test | PASS | npm test exit 0 |
| integration_regression | PASS | test:integration exit 0 |
| private_guard | PASS | No staged excluded paths; no disallowed internal references in public scan roots |
| banned_claims | PASS | No disallowed affirmative forbidden stems in public scan roots |
| screenshot_readiness | PASS | All four screenshot paths present |

Detailed command output remains local and is intentionally excluded from this public summary.

This summary supports **selected-control partial / process evidence** only - not certification, compliance, audit pass, or production readiness.
