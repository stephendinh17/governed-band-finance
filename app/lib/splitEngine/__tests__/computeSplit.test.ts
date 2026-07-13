import { computeSplit } from "../computeSplit";
import { referenceLargestRemainder } from "../referenceOracle";
import type { Currency, GigInput } from "../types";
import goldenVectors from "./fixtures/golden-vectors.json";

const USD: Currency = { code: "USD", exponent: 2 };
const JPY: Currency = { code: "JPY", exponent: 0 };
const BHD: Currency = { code: "BHD", exponent: 3 };

function baseInput(overrides: Partial<GigInput> = {}): GigInput {
  return {
    grossMinor: 10_000,
    tipsMinor: 0,
    expenses: [],
    members: [
      { memberId: "a", weight: 1 },
      { memberId: "b", weight: 1 },
    ],
    cut: { kind: "fixed", valueMinor: 0 },
    tipsRule: "equal",
    ...overrides,
  };
}

function assertReconciles(grossMinor: number, value: {
  expensesMinor: number;
  cutMinor: number;
  lines: { baseShareMinor: number; tipsShareMinor: number }[];
}): void {
  const base = value.lines.reduce((s, l) => s + l.baseShareMinor, 0);
  const tips = value.lines.reduce((s, l) => s + l.tipsShareMinor, 0);
  expect(base + value.cutMinor + value.expensesMinor + tips).toBe(grossMinor);
}

describe("computeSplit integration", () => {
  describe("TC-F13-01 / AC-M2–M4 expense-first waterfall", () => {
    it("deducts expenses before cut and member remainder", () => {
      const input = baseInput({
        grossMinor: 5000,
        expenses: [300, 200],
        cut: { kind: "fixed", valueMinor: 500 },
        members: [{ memberId: "solo", weight: 1 }],
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.expensesMinor).toBe(500);
      expect(result.value.cutMinor).toBe(500);
      expect(result.value.lines[0].baseShareMinor).toBe(4000);
      assertReconciles(5000, result.value);
    });

    it("uses base_pool = grossMinor - tipsMinor", () => {
      const input = baseInput({
        grossMinor: 3000,
        tipsMinor: 600,
        expenses: [100],
        cut: { kind: "percent", basisPoints: 0 },
        members: [{ memberId: "solo", weight: 1 }],
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.lines[0].baseShareMinor).toBe(2300);
      expect(result.value.lines[0].tipsShareMinor).toBe(600);
    });
  });

  describe("TC-F4 cut models", () => {
    it("fixed cut reconciles", () => {
      const result = computeSplit(
        baseInput({ cut: { kind: "fixed", valueMinor: 1000 } }),
        0,
        USD,
        "f1"
      );
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.cutMinor).toBe(1000);
      assertReconciles(10_000, result.value);
    });

    it("percent cut uses basis points on post-expense base", () => {
      const input = baseInput({
        expenses: [1000],
        cut: { kind: "percent", basisPoints: 5000 },
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.cutMinor).toBe(4500);
      assertReconciles(10_000, result.value);
    });

    it("extra_share cut uses augmented largest-remainder pass", () => {
      const input = baseInput({
        grossMinor: 6000,
        expenses: [600],
        cut: { kind: "extra_share", shares: 2 },
        members: [
          { memberId: "a", weight: 1 },
          { memberId: "b", weight: 1 },
        ],
      });
      const result = computeSplit(input, 5, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      const post = 5400;
      const oracle = referenceLargestRemainder(
        post,
        [
          { memberId: "a", weight: 1 },
          { memberId: "b", weight: 1 },
          { memberId: "__leader_cut__", weight: 2 },
        ],
        5
      );
      expect(result.value.cutMinor).toBe(oracle.__leader_cut__);
      expect(result.value.lines[0].baseShareMinor).toBe(oracle.a);
      assertReconciles(6000, result.value);
    });
  });

  describe("TC-F6 / AC-M5 tips", () => {
    it("allocates tips equally", () => {
      const input = baseInput({ grossMinor: 1000, tipsMinor: 300 });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.lines[0].tipsShareMinor).toBe(150);
      expect(result.value.lines[1].tipsShareMinor).toBe(150);
    });

    it("allocates tips by_weight", () => {
      const input = baseInput({
        grossMinor: 1000,
        tipsMinor: 300,
        tipsRule: "by_weight",
        members: [
          { memberId: "a", weight: 2 },
          { memberId: "b", weight: 1 },
        ],
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      const tips = referenceLargestRemainder(
        300,
        [
          { memberId: "a", weight: 2 },
          { memberId: "b", weight: 1 },
        ],
        0
      );
      expect(result.value.lines[0].tipsShareMinor).toBe(tips.a);
      expect(result.value.lines[1].tipsShareMinor).toBe(tips.b);
    });
  });

  describe("TC-F13-03 deficit", () => {
    it("returns deficit error when expenses plus fixed cut exceed base pool", () => {
      const input = baseInput({
        grossMinor: 1000,
        expenses: [600],
        cut: { kind: "fixed", valueMinor: 500 },
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(false);
      if (result.ok) return;
      expect(result.error.kind).toBe("deficit");
    });
  });

  describe("TC-F13-04 zero weights", () => {
    it("equal-divides distributable base when all weights are zero", () => {
      const input = baseInput({
        members: [
          { memberId: "a", weight: 0 },
          { memberId: "b", weight: 0 },
        ],
        cut: { kind: "fixed", valueMinor: 0 },
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.lines[0].baseShareMinor).toBe(5000);
      expect(result.value.lines[1].baseShareMinor).toBe(5000);
    });
  });

  describe("TC-F13-07 boundaries and currency", () => {
    it("accepts JPY exponent 0", () => {
      const input = baseInput({
        grossMinor: 100,
        members: [{ memberId: "solo", weight: 1 }],
      });
      const result = computeSplit(input, 0, JPY, "f1");
      expect(result.ok).toBe(true);
    });

    it("accepts BHD exponent 3", () => {
      const input = baseInput({
        grossMinor: 1000,
        members: [{ memberId: "solo", weight: 1 }],
      });
      const result = computeSplit(input, 0, BHD, "f1");
      expect(result.ok).toBe(true);
    });

    it("rejects basisPoints above 10000", () => {
      const input = baseInput({
        cut: { kind: "percent", basisPoints: 10001 },
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(false);
      if (result.ok) return;
      expect(result.error.kind).toBe("invalid_input");
    });

    it("handles zero gross", () => {
      const input = baseInput({
        grossMinor: 0,
        members: [{ memberId: "solo", weight: 1 }],
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.lines[0].totalMinor).toBe(0);
    });

    it("rejects empty member roster", () => {
      const input = baseInput({ members: [] });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(false);
    });

    it("returns deficit when expenses exceed gross (no fixed cut)", () => {
      const input = baseInput({
        grossMinor: 1000,
        expenses: [1200],
        cut: { kind: "fixed", valueMinor: 0 },
        members: [{ memberId: "solo", weight: 1 }],
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(false);
      if (result.ok) return;
      expect(result.error.kind).toBe("deficit");
    });

    it("100% percent leader cut leaves zero distributable base and reconciles", () => {
      const input = baseInput({
        grossMinor: 10_000,
        expenses: [500],
        cut: { kind: "percent", basisPoints: 10_000 },
        members: [
          { memberId: "a", weight: 1 },
          { memberId: "b", weight: 1 },
        ],
      });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.cutMinor).toBe(9500);
      expect(result.value.lines.every((l) => l.baseShareMinor === 0)).toBe(true);
      assertReconciles(10_000, result.value);
    });
  });

  describe("invalid inputs AC-M14", () => {
    it("rejects non-integer gross", () => {
      const input = baseInput({ grossMinor: 10.5 });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(false);
    });

    it("rejects tips exceeding gross", () => {
      const input = baseInput({ tipsMinor: 11_000 });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(false);
    });

    it("rejects negative expense", () => {
      const input = baseInput({ expenses: [-1] });
      const result = computeSplit(input, 0, USD, "f1");
      expect(result.ok).toBe(false);
    });
  });

  describe("TC-F13-02 reference oracle on base shares", () => {
    it("matches reference allocation for weighted remainder path", () => {
      const input = baseInput({
        grossMinor: 7777,
        expenses: [77],
        cut: { kind: "fixed", valueMinor: 100 },
        members: [
          { memberId: "a", weight: 3 },
          { memberId: "b", weight: 5 },
          { memberId: "c", weight: 7 },
        ],
      });
      const result = computeSplit(input, 19, USD, "f1");
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      const distributable = 7777 - 77 - 100;
      const oracle = referenceLargestRemainder(
        distributable,
        input.members,
        19
      );
      for (const line of result.value.lines) {
        expect(line.baseShareMinor).toBe(oracle[line.memberId]);
      }
    });
  });

  describe("TC-F13-09 golden vectors", () => {
    it.each(goldenVectors as Array<{
      id: string;
      seed: number;
      currency: Currency;
      formulaVersion: string;
      input: GigInput;
      expected: {
        expensesMinor: number;
        cutMinor: number;
        lines: {
          memberId: string;
          baseShareMinor: number;
          tipsShareMinor: number;
          totalMinor: number;
        }[];
      };
    }>)("frozen corpus %s", (vector) => {
      const result = computeSplit(
        vector.input,
        vector.seed,
        vector.currency,
        vector.formulaVersion
      );
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.value.expensesMinor).toBe(vector.expected.expensesMinor);
      expect(result.value.cutMinor).toBe(vector.expected.cutMinor);
      expect(result.value.lines).toEqual(vector.expected.lines);
      assertReconciles(vector.input.grossMinor, result.value);
    });
  });

  describe("determinism AC-M6", () => {
    it("returns identical breakdown on repeat calls", () => {
      const input = baseInput({
        tipsMinor: 250,
        expenses: [125],
        cut: { kind: "percent", basisPoints: 1250 },
      });
      const a = computeSplit(input, 99, USD, "f1");
      const b = computeSplit(input, 99, USD, "f1");
      expect(a).toEqual(b);
    });
  });
});