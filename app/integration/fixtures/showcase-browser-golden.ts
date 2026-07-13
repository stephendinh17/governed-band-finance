/**
 * Browser regression golden for sf-simple-gross-usd.
 * Values derived at module load from runFixtureCalculation + formatMinor
 * (same path as showcaseClient → buildPageModel), not hand-authored totals.
 */
import { getSyntheticFixtureById } from "../../src/data/syntheticFixtures";
import { runFixtureCalculation } from "../../src/calculatorShell/computeFromFixture";

export interface ShowcaseBrowserGolden {
  fixtureId: string;
  reconciliationContains: string;
  memberNames: string[];
  memberTotalDisplays: string[];
  grossDisplay: string;
}

function buildSimpleGrossGolden(): ShowcaseBrowserGolden {
  const fixture = getSyntheticFixtureById("sf-simple-gross-usd");
  if (!fixture) {
    throw new Error("Missing fixture sf-simple-gross-usd");
  }
  const state = runFixtureCalculation(fixture);
  if (state.status !== "success") {
    throw new Error("sf-simple-gross-usd expected success state for golden");
  }
  return {
    fixtureId: fixture.id,
    reconciliationContains: state.totals.grossDisplay,
    memberNames: state.rows.map((r) => r.displayName),
    memberTotalDisplays: state.rows.map((r) => r.totalDisplay),
    grossDisplay: state.totals.grossDisplay,
  };
}

export const SIMPLE_GROSS_USD_GOLDEN: ShowcaseBrowserGolden =
  buildSimpleGrossGolden();