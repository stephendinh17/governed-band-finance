import { largestRemainder } from "../largestRemainder";
import { referenceLargestRemainder } from "../referenceOracle";

describe("largestRemainder", () => {
  it("distributes total exactly across weights", () => {
    const weights = [
      { memberId: "a", weight: 1 },
      { memberId: "b", weight: 1 },
      { memberId: "c", weight: 1 },
    ];
    const alloc = largestRemainder(10, weights, 0);
    expect(alloc.a + alloc.b + alloc.c).toBe(10);
  });

  it("is deterministic for the same seed", () => {
    const weights = [
      { memberId: "a", weight: 33 },
      { memberId: "b", weight: 33 },
      { memberId: "c", weight: 34 },
    ];
    const first = largestRemainder(100, weights, 42);
    const second = largestRemainder(100, weights, 42);
    expect(first).toEqual(second);
  });

  it("uses seeded rotation for remainder tiebreak", () => {
    const weights = [
      { memberId: "a", weight: 1 },
      { memberId: "b", weight: 1 },
      { memberId: "c", weight: 1 },
    ];
    const seed0 = largestRemainder(10, weights, 0);
    const seed1 = largestRemainder(10, weights, 1);
    expect(seed0.a + seed0.b + seed0.c).toBe(10);
    expect(seed1.a + seed1.b + seed1.c).toBe(10);
    expect(seed0).not.toEqual(seed1);
  });

  it("matches BigInt reference oracle", () => {
    const weights = [
      { memberId: "m1", weight: 7 },
      { memberId: "m2", weight: 11 },
      { memberId: "m3", weight: 3 },
    ];
    for (const total of [1, 99, 10_000, 999_999]) {
      for (const seed of [0, 1, 17, 0xffff]) {
        const engine = largestRemainder(total, weights, seed);
        const oracle = referenceLargestRemainder(total, weights, seed);
        expect(engine).toEqual(oracle);
      }
    }
  });
});