import type { MemberWeight, TiebreakSeed } from "./types";

function rotate(index: number, seed: TiebreakSeed, n: number): number {
  return (index + (seed >>> 0)) % n;
}

/**
 * BigInt exact-rational reference allocator (test-only, DDD §6.1.9 / DA-D-01).
 */
export function referenceLargestRemainder(
  total: number,
  weights: MemberWeight[],
  seed: TiebreakSeed
): Record<string, number> {
  const n = weights.length;
  if (n === 0) return {};

  const W = weights.reduce((s, w) => s + w.weight, 0);
  if (W <= 0) throw new Error("positive weight sum required");

  const totalB = BigInt(total);
  const WB = BigInt(W);
  const floors: number[] = [];
  const remainders: bigint[] = [];

  for (let i = 0; i < n; i++) {
    const wi = BigInt(weights[i].weight);
    const product = totalB * wi;
    floors[i] = Number(product / WB);
    remainders[i] = product % WB;
  }

  const allocated = floors.reduce((a, b) => a + b, 0);
  const remainderUnits = total - allocated;

  const indices = weights.map((_, i) => i);
  indices.sort((a, b) => {
    if (remainders[a] !== remainders[b]) {
      if (remainders[b] > remainders[a]) return 1;
      if (remainders[b] < remainders[a]) return -1;
      return 0;
    }
    return rotate(a, seed, n) - rotate(b, seed, n);
  });

  const out: Record<string, number> = {};
  for (let i = 0; i < n; i++) {
    out[weights[i].memberId] = floors[i];
  }
  for (let k = 0; k < remainderUnits; k++) {
    const idx = indices[k];
    const id = weights[idx].memberId;
    out[id] = out[id] + 1;
  }
  return out;
}