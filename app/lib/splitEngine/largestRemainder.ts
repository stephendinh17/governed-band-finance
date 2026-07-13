import type { MemberWeight, TiebreakSeed } from "./types";

export type AllocationMap = Record<string, number>;

function rotate(index: number, seed: TiebreakSeed, n: number): number {
  const s = seed >>> 0;
  return (index + s) % n;
}

function needsBigInt(total: number, weights: MemberWeight[]): boolean {
  for (const w of weights) {
    if (total !== 0 && w.weight !== 0 && total * w.weight > Number.MAX_SAFE_INTEGER) {
      return true;
    }
  }
  return false;
}

/**
 * Integer largest-remainder allocation (DDD §6.1.3).
 */
export function largestRemainder(
  total: number,
  weights: MemberWeight[],
  seed: TiebreakSeed
): AllocationMap {
  const n = weights.length;
  if (n === 0) {
    return {};
  }

  const W = weights.reduce((sum, w) => sum + w.weight, 0);
  if (W <= 0) {
    throw new Error("largestRemainder requires positive total weight");
  }

  const useBigInt = needsBigInt(total, weights);
  const floors = new Array<number>(n).fill(0);
  const remainders: Array<number | bigint> = new Array(n);

  if (useBigInt) {
    const totalB = BigInt(total);
    const WB = BigInt(W);
    for (let i = 0; i < n; i++) {
      const wi = BigInt(weights[i].weight);
      const product = totalB * wi;
      floors[i] = Number(product / WB);
      remainders[i] = product % WB;
    }
  } else {
    for (let i = 0; i < n; i++) {
      const wi = weights[i].weight;
      floors[i] = Math.floor((total * wi) / W);
      remainders[i] = (total * wi) % W;
    }
  }

  const allocated = floors.reduce((a, b) => a + b, 0);
  const remainderUnits = total - allocated;

  const indices = weights.map((_, i) => i);
  indices.sort((a, b) => {
    const remA = remainders[a];
    const remB = remainders[b];
    if (remA !== remB) {
      if (typeof remA === "bigint" || typeof remB === "bigint") {
        const bigA = typeof remA === "bigint" ? remA : BigInt(remA);
        const bigB = typeof remB === "bigint" ? remB : BigInt(remB);
        if (bigB > bigA) return 1;
        if (bigB < bigA) return -1;
        return 0;
      }
      return (remB as number) - (remA as number);
    }
    return rotate(a, seed, n) - rotate(b, seed, n);
  });

  const out: AllocationMap = {};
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