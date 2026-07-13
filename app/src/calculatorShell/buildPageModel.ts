import {
  DEFAULT_SYNTHETIC_FIXTURE_ID,
  listSyntheticFixtures,
} from "../data/syntheticFixtures";
import { runFixtureCalculation } from "./computeFromFixture";
import type { FixtureSummary, ShowcasePageModel } from "./types";

function fixtureLabel(description: string, bandName: string): string {
  const short = description.replace(/^Synthetic demo:\s*/i, "");
  return `${bandName} — ${short}`;
}

export function buildFixtureSummaries(): FixtureSummary[] {
  return listSyntheticFixtures().map((f) => ({
    id: f.id,
    label: fixtureLabel(f.description, f.meta.bandName),
  }));
}

export function buildPageModel(
  selectedFixtureId: string = DEFAULT_SYNTHETIC_FIXTURE_ID
): ShowcasePageModel {
  const fixtures = buildFixtureSummaries();
  const fixture =
    listSyntheticFixtures().find((f) => f.id === selectedFixtureId) ??
    listSyntheticFixtures().find((f) => f.id === DEFAULT_SYNTHETIC_FIXTURE_ID)!;

  return {
    fixtures,
    selectedFixtureId: fixture.id,
    state: runFixtureCalculation(fixture),
  };
}