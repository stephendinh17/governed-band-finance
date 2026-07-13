---

doc_id: gbf-public-synthetic-fixtures-v1
artifact_type: SYNTHETIC_FIXTURE_CATALOG
issued_at: 2026-06-28
status: APPROVED_FOR_PUBLICATION
scope: Public-safe synthetic gig scenarios for the Governed Band Finance calculate-only showcase.

---

# Synthetic Fixture Catalog (Public Showcase)

## Disclaimer

All band names, venues, member stage names, and dollar or yen amounts in this catalog are **synthetic demo data** for illustration only. They do not describe real events, people, or payouts.

Governed Band Finance is **calculate-only**: it produces transparent split breakdowns for planning and discussion. It does not transfer, hold, or disburse funds. Settlement between members happens outside the application. Output here is not tax, legal, or financial advice.

## TypeScript module

The machine-readable catalog lives in the application package as `src/data/syntheticFixtures.ts`. Each entry wraps a `GigInput` plus display metadata for the public split engine (`computeSplit`). Internal SRS or DDD document paths are not reproduced in this public index.

Exported helpers:

- `SYNTHETIC_FIXTURES` — full catalog
- `getSyntheticFixtureById(id)`
- `listSyntheticFixtures()`
- `getSyntheticFixturesByTag(tag)`
- `DEFAULT_SYNTHETIC_FIXTURE_ID` — recommended default for demo UIs

## Scenario coverage

| Scenario tag | Fixture id | Intent |
|---|---|---|
| `simple_gross_split` | `sf-simple-gross-usd` | Three-member equal-weight gross split, no expenses or leader cut |
| `expenses` | `sf-expenses-waterfall` | Expenses deducted before fixed leader cut and remainder |
| `fixed_cut` | `sf-fixed-leader-cut` | Fixed minor-unit leader fee before weighted member shares |
| `percent_cut` | `sf-percent-leader-cut` | Basis-point leader share on post-expense base |
| `extra_share_cut` | `sf-extra-share-leader` | Leader extra-share augmented largest-remainder allocation |
| `tips` | `sf-tips-equal-split` | Equal tip allocation alongside base shares |
| `deficit` | `sf-deficit-shortfall` | Expenses plus cut exceed distributable base (engine deficit path) |
| `zero_weights` | `sf-zero-weights-equal` | All member weights zero — equal division fallback |
| `non_usd_exponent` | `sf-jpy-whole-yen` | JPY whole-minor currency exponent |

## Expected outcomes

Fixtures carry an `expectedOutcome` of `success` or `deficit`. Demo UIs should call `computeSplit` with the fixture’s `input`, `seed`, `currency`, and `formulaVersion`. Success fixtures yield a reconciled breakdown; deficit fixtures surface the engine’s deficit error without inventing payout lines.
