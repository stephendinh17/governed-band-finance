import type { Currency, GigInput, TiebreakSeed } from "../../lib/splitEngine";

export type FixtureScenarioTag =
  | "simple_gross_split"
  | "expenses"
  | "fixed_cut"
  | "percent_cut"
  | "extra_share_cut"
  | "tips"
  | "deficit"
  | "zero_weights"
  | "non_usd_exponent";

export type FixtureExpectedOutcome = "success" | "deficit";

export interface SyntheticGigMeta {
  bandName: string;
  venueName: string;
  gigLabel: string;
  dateIso: string;
}

export interface SyntheticMemberDisplay {
  memberId: string;
  displayName: string;
  role?: string;
}

export interface SyntheticFixture {
  id: string;
  tag: FixtureScenarioTag;
  description: string;
  meta: SyntheticGigMeta;
  members: SyntheticMemberDisplay[];
  seed: TiebreakSeed;
  currency: Currency;
  formulaVersion: string;
  input: GigInput;
  expectedOutcome: FixtureExpectedOutcome;
}

const DEMO_FORMULA = "f1";

const sfSimpleGrossUsd: SyntheticFixture = {
  id: "sf-simple-gross-usd",
  tag: "simple_gross_split",
  description:
    "Synthetic demo: even-weight trio splits gross pay with no expenses or leader cut.",
  meta: {
    bandName: "The Cedar Lantern Trio",
    venueName: "North Wharf Pavilion",
    gigLabel: "Harbor Lights Session",
    dateIso: "2026-04-12",
  },
  members: [
    { memberId: "cedar-keys", displayName: "Rio Cedar", role: "keys" },
    { memberId: "cedar-bass", displayName: "Mara Lantern", role: "bass" },
    { memberId: "cedar-drums", displayName: "Pax North", role: "drums" },
  ],
  seed: 0,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 12_000,
    tipsMinor: 0,
    expenses: [],
    members: [
      { memberId: "cedar-keys", weight: 1 },
      { memberId: "cedar-bass", weight: 1 },
      { memberId: "cedar-drums", weight: 1 },
    ],
    cut: { kind: "fixed", valueMinor: 0 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

const sfExpensesFirst: SyntheticFixture = {
  id: "sf-expenses-waterfall",
  tag: "expenses",
  description:
    "Synthetic demo: travel and backline costs deducted before leader cut and member shares.",
  meta: {
    bandName: "Velvet Compass Quartet",
    venueName: "Glasshouse Atrium Hall",
    gigLabel: "Compass Points Showcase",
    dateIso: "2026-05-03",
  },
  members: [{ memberId: "compass-lead", displayName: "Ivy Compass", role: "vocals" }],
  seed: 0,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 5_000,
    tipsMinor: 0,
    expenses: [300, 200],
    members: [{ memberId: "compass-lead", weight: 1 }],
    cut: { kind: "fixed", valueMinor: 500 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

const sfFixedLeaderCut: SyntheticFixture = {
  id: "sf-fixed-leader-cut",
  tag: "fixed_cut",
  description:
    "Synthetic demo: fixed leader fee in minor units before weighted member remainder.",
  meta: {
    bandName: "Moonlit Rail Collective",
    venueName: "Copper Rail Ballroom",
    gigLabel: "Midnight Freight Set",
    dateIso: "2026-03-18",
  },
  members: [
    { memberId: "rail-a", displayName: "Sage Rail", role: "guitar" },
    { memberId: "rail-b", displayName: "Wren Copper", role: "sax" },
  ],
  seed: 0,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 10_000,
    tipsMinor: 0,
    expenses: [],
    members: [
      { memberId: "rail-a", weight: 1 },
      { memberId: "rail-b", weight: 1 },
    ],
    cut: { kind: "fixed", valueMinor: 1_000 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

const sfPercentLeaderCut: SyntheticFixture = {
  id: "sf-percent-leader-cut",
  tag: "percent_cut",
  description:
    "Synthetic demo: fifty percent leader share on post-expense base using basis points.",
  meta: {
    bandName: "Aurora Finch Ensemble",
    venueName: "Summit Finch Theater",
    gigLabel: "Dawn Chorus Rehearsal Live",
    dateIso: "2026-06-01",
  },
  members: [
    { memberId: "finch-a", displayName: "Luma Finch", role: "violin" },
    { memberId: "finch-b", displayName: "Orion Finch", role: "cello" },
  ],
  seed: 0,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 10_000,
    tipsMinor: 0,
    expenses: [1_000],
    members: [
      { memberId: "finch-a", weight: 1 },
      { memberId: "finch-b", weight: 1 },
    ],
    cut: { kind: "percent", basisPoints: 5_000 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

const sfExtraShareCut: SyntheticFixture = {
  id: "sf-extra-share-leader",
  tag: "extra_share_cut",
  description:
    "Synthetic demo: leader extra-share weighting in the augmented largest-remainder pass.",
  meta: {
    bandName: "Pine Echo Duo",
    venueName: "Echo Pines Lodge",
    gigLabel: "Forest Resonance Night",
    dateIso: "2026-02-22",
  },
  members: [
    { memberId: "echo-a", displayName: "Fern Echo", role: "mandolin" },
    { memberId: "echo-b", displayName: "Briar Echo", role: "banjo" },
  ],
  seed: 5,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 6_000,
    tipsMinor: 0,
    expenses: [600],
    members: [
      { memberId: "echo-a", weight: 1 },
      { memberId: "echo-b", weight: 1 },
    ],
    cut: { kind: "extra_share", shares: 2 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

const sfTipsEqual: SyntheticFixture = {
  id: "sf-tips-equal-split",
  tag: "tips",
  description:
    "Synthetic demo: tip jar allocated equally across roster alongside base shares.",
  meta: {
    bandName: "Silver Harbor Sextet",
    venueName: "Harbor Lantern Pier",
    gigLabel: "Tidepool Encore",
    dateIso: "2026-07-09",
  },
  members: [
    { memberId: "harbor-a", displayName: "Cove Silver", role: "trumpet" },
    { memberId: "harbor-b", displayName: "Reed Silver", role: "clarinet" },
  ],
  seed: 0,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 1_000,
    tipsMinor: 300,
    expenses: [],
    members: [
      { memberId: "harbor-a", weight: 1 },
      { memberId: "harbor-b", weight: 1 },
    ],
    cut: { kind: "fixed", valueMinor: 0 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

const sfDeficitScenario: SyntheticFixture = {
  id: "sf-deficit-shortfall",
  tag: "deficit",
  description:
    "Synthetic demo: expenses plus fixed leader cut exceed the distributable base pool.",
  meta: {
    bandName: "Cinder Atlas Trio",
    venueName: "Atlas Cinder Studio",
    gigLabel: "Shortfall Illustration Set",
    dateIso: "2026-01-15",
  },
  members: [
    { memberId: "atlas-a", displayName: "Ember Atlas", role: "piano" },
    { memberId: "atlas-b", displayName: "Ash Atlas", role: "upright bass" },
  ],
  seed: 0,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 1_000,
    tipsMinor: 0,
    expenses: [600],
    members: [
      { memberId: "atlas-a", weight: 1 },
      { memberId: "atlas-b", weight: 1 },
    ],
    cut: { kind: "fixed", valueMinor: 500 },
    tipsRule: "equal",
  },
  expectedOutcome: "deficit",
};

const sfZeroWeights: SyntheticFixture = {
  id: "sf-zero-weights-equal",
  tag: "zero_weights",
  description:
    "Synthetic demo: all roster weights zero triggers equal division of distributable base.",
  meta: {
    bandName: "Quartz Meadow Band",
    venueName: "Meadow Quartz Barn",
    gigLabel: "Equal Weight Fallback",
    dateIso: "2026-08-20",
  },
  members: [
    { memberId: "meadow-a", displayName: "Flint Meadow", role: "rhythm" },
    { memberId: "meadow-b", displayName: "Slate Meadow", role: "lead" },
  ],
  seed: 0,
  currency: { code: "USD", exponent: 2 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 10_000,
    tipsMinor: 0,
    expenses: [],
    members: [
      { memberId: "meadow-a", weight: 0 },
      { memberId: "meadow-b", weight: 0 },
    ],
    cut: { kind: "fixed", valueMinor: 0 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

const sfJpyExponent: SyntheticFixture = {
  id: "sf-jpy-whole-yen",
  tag: "non_usd_exponent",
  description:
    "Synthetic demo: Japanese yen whole-minor exponent with a two-member weighted split.",
  meta: {
    bandName: "Neon Kite Orchestra",
    venueName: "Kite Neon Garden",
    gigLabel: "Whole-Yen Showcase",
    dateIso: "2026-09-11",
  },
  members: [
    { memberId: "kite-a", displayName: "Haru Kite", role: "shamisen" },
    { memberId: "kite-b", displayName: "Sora Kite", role: "taiko" },
  ],
  seed: 0,
  currency: { code: "JPY", exponent: 0 },
  formulaVersion: DEMO_FORMULA,
  input: {
    grossMinor: 50_000,
    tipsMinor: 0,
    expenses: [],
    members: [
      { memberId: "kite-a", weight: 2 },
      { memberId: "kite-b", weight: 1 },
    ],
    cut: { kind: "fixed", valueMinor: 0 },
    tipsRule: "equal",
  },
  expectedOutcome: "success",
};

export const SYNTHETIC_FIXTURES: readonly SyntheticFixture[] = [
  sfSimpleGrossUsd,
  sfExpensesFirst,
  sfFixedLeaderCut,
  sfPercentLeaderCut,
  sfExtraShareCut,
  sfTipsEqual,
  sfDeficitScenario,
  sfZeroWeights,
  sfJpyExponent,
] as const;

export const DEFAULT_SYNTHETIC_FIXTURE_ID = sfSimpleGrossUsd.id;

export function getSyntheticFixtureById(id: string): SyntheticFixture | undefined {
  return SYNTHETIC_FIXTURES.find((f) => f.id === id);
}

export function listSyntheticFixtures(): readonly SyntheticFixture[] {
  return SYNTHETIC_FIXTURES;
}

export function getSyntheticFixturesByTag(
  tag: FixtureScenarioTag
): readonly SyntheticFixture[] {
  return SYNTHETIC_FIXTURES.filter((f) => f.tag === tag);
}