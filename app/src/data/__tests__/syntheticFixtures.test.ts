import { computeSplit } from "../../../lib/splitEngine";
import {
  FixtureScenarioTag,
  SYNTHETIC_FIXTURES,
  getSyntheticFixtureById,
  getSyntheticFixturesByTag,
  listSyntheticFixtures,
} from "../syntheticFixtures";

/** Documented denylist for AC-7 public-safe string scan. */
export const PII_STRING_DENYLIST = [
  "example.com",
  "venmo",
  "paypal",
  "zelle",
  "iban",
  "ssn",
] as const;

const REQUIRED_TAGS: FixtureScenarioTag[] = [
  "simple_gross_split",
  "expenses",
  "fixed_cut",
  "percent_cut",
  "extra_share_cut",
  "tips",
  "deficit",
  "zero_weights",
  "non_usd_exponent",
];

const FORBIDDEN_CLAIM_STEMS = [
  "certified",
  "compliant",
  "guaranteed",
  "audit pass",
  "production financial",
  "money movement",
  "banking",
  "custody",
];

const PHONE_OR_CC_PATTERN = /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b|\b\d{13,19}\b/;

function collectPublicStrings(
  fixture: (typeof SYNTHETIC_FIXTURES)[number]
): string[] {
  return [
    fixture.meta.bandName,
    fixture.meta.venueName,
    fixture.description,
    ...fixture.members.map((m) => m.displayName),
  ];
}

describe("syntheticFixtures catalog", () => {
  it("exports helpers and a non-empty catalog", () => {
    expect(SYNTHETIC_FIXTURES.length).toBeGreaterThanOrEqual(9);
    expect(listSyntheticFixtures()).toBe(SYNTHETIC_FIXTURES);
    expect(getSyntheticFixtureById("sf-simple-gross-usd")).toBeDefined();
    expect(getSyntheticFixturesByTag("simple_gross_split").length).toBeGreaterThan(
      0
    );
  });

  it("covers every required scenario tag (AC-3)", () => {
    for (const tag of REQUIRED_TAGS) {
      const matches = SYNTHETIC_FIXTURES.filter((f) => f.tag === tag);
      expect(matches.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("validates GigInput shape per fixture (AC-4)", () => {
    for (const fixture of SYNTHETIC_FIXTURES) {
      const { input } = fixture;
      expect(input.grossMinor).toBeGreaterThanOrEqual(0);
      expect(Number.isInteger(input.grossMinor)).toBe(true);
      expect(input.tipsMinor).toBeGreaterThanOrEqual(0);
      expect(Number.isInteger(input.tipsMinor)).toBe(true);
      expect(input.tipsMinor).toBeLessThanOrEqual(input.grossMinor);
      expect(input.members.length).toBeGreaterThanOrEqual(1);
      expect(input.members.length).toBeLessThanOrEqual(50);
      const ids = input.members.map((m) => m.memberId);
      expect(new Set(ids).size).toBe(ids.length);
      for (const exp of input.expenses) {
        expect(exp).toBeGreaterThanOrEqual(0);
        expect(Number.isInteger(exp)).toBe(true);
      }
      for (const m of input.members) {
        expect(m.weight).toBeGreaterThanOrEqual(0);
      }
      for (const display of fixture.members) {
        expect(ids).toContain(display.memberId);
      }
    }
  });

  it("passes PII/forbidden-pattern scan on display metadata (AC-7)", () => {
    for (const fixture of SYNTHETIC_FIXTURES) {
      for (const text of collectPublicStrings(fixture)) {
        expect(text).not.toMatch(/@/);
        expect(text.toLowerCase()).not.toMatch(PHONE_OR_CC_PATTERN);
        for (const denied of PII_STRING_DENYLIST) {
          expect(text.toLowerCase()).not.toContain(denied);
        }
      }
    }
  });

  it("keeps fixture descriptions free of forbidden claim stems (AC-11)", () => {
    for (const fixture of SYNTHETIC_FIXTURES) {
      const lower = fixture.description.toLowerCase();
      for (const stem of FORBIDDEN_CLAIM_STEMS) {
        expect(lower).not.toContain(stem);
      }
    }
  });

  it("computeSplit succeeds and reconciles for success fixtures (AC-5)", () => {
    const successFixtures = SYNTHETIC_FIXTURES.filter(
      (f) => f.expectedOutcome === "success"
    );
    expect(successFixtures.length).toBeGreaterThan(0);
    for (const fixture of successFixtures) {
      const result = computeSplit(
        fixture.input,
        fixture.seed,
        fixture.currency,
        fixture.formulaVersion
      );
      expect(result.ok).toBe(true);
      if (!result.ok) continue;
      expect(result.value.reconciled).toBe(true);
    }
  });

  it("computeSplit returns deficit for deficit fixtures (AC-6)", () => {
    const deficitFixtures = SYNTHETIC_FIXTURES.filter(
      (f) => f.expectedOutcome === "deficit"
    );
    expect(deficitFixtures.length).toBeGreaterThan(0);
    for (const fixture of deficitFixtures) {
      const result = computeSplit(
        fixture.input,
        fixture.seed,
        fixture.currency,
        fixture.formulaVersion
      );
      expect(result.ok).toBe(false);
      if (result.ok) continue;
      expect(result.error.kind).toBe("deficit");
    }
  });
});