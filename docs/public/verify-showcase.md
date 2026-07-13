---

doc_id: gbf-public-verify-showcase-howto-v1
artifact_type: PUBLIC_VERIFICATION_HOWTO
issued_at: 2026-06-28
status: APPROVED_FOR_PUBLICATION
scope: How to run the public showcase verification script from a clean checkout

---

# Verify the public showcase (local)

This repository includes a repeatable verification orchestrator for **public showcase** boundaries and tests. It records a markdown summary under `evidence/public/tests/` for process evidence — not certification, compliance, audit pass, or production readiness.

## Run command (from repository root)

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify-public-showcase.ps1
```

On Linux or macOS, when PowerShell is installed:

```sh
./scripts/verify-public-showcase.sh
```

## Hard gates (non-zero exit if any fail)

| Phase | What it checks |
| --- | --- |
| **npm test** | Runs `npm test` in `app/` (Jest suite). |
| **integration_regression** | Runs `npm run test:integration` in `app/` (Playwright browser checks for calculator bundle + evidence panel). Requires one-time `npx playwright install chromium` locally if browsers are missing. |
| **private guard** | Staged git paths must not match excluded internal trees; public markdown must not reference internal spec paths without boundary/disclaimer context. |
| **banned claims** | Public markdown must not use forbidden marketing stems affirmatively (see `evidence/public/evidence-map.md` and `docs/public/claim-safety-copy-bank.md`). |

## Soft gate (WARN only — does not alone fail the script)

| Phase | What it checks |
| --- | --- |
| **screenshot readiness** | Checks the four tracked desktop/mobile showcase captures; missing files emit WARN. |

## Optional flags

- `-SkipTests` — scan-only (private guard + banned claims + screenshots); skips `npm test`.
- `-SkipGit` — skips staged-path check; public reference scan still runs.

## Evidence output

Each run updates `evidence/public/tests/verify-run-summary.md` with per-phase status and a UTC timestamp. Raw command output stays local and is not embedded in the public summary.

## Local integration command (app/)

```bash
cd app
npm run test:integration
```

Writes `evidence/public/tests/integration-run-summary.md` after each run.

## Related pointers

- [Evidence map](../../evidence/public/evidence-map.md) — publication boundary and curated delivery-lane registry
- [Claim-safety copy bank](./claim-safety-copy-bank.md) — approved public wording
