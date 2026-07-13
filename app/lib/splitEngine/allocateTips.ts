import { equalDivision } from "./equalDivision";
import { largestRemainder } from "./largestRemainder";
import type { MemberWeight, TiebreakSeed } from "./types";

export function allocateTips(
  tipsMinor: number,
  tipsRule: "equal" | "by_weight",
  members: MemberWeight[],
  seed: TiebreakSeed
): Record<string, number> {
  if (tipsMinor === 0) {
    const zero: Record<string, number> = {};
    for (const m of members) {
      zero[m.memberId] = 0;
    }
    return zero;
  }

  if (tipsRule === "equal") {
    const unitWeights = members.map((m) => ({ memberId: m.memberId, weight: 1 }));
    return largestRemainder(tipsMinor, unitWeights, seed);
  }

  const weightSum = members.reduce((s, m) => s + m.weight, 0);
  if (weightSum === 0) {
    return equalDivision(tipsMinor, members, seed);
  }
  return largestRemainder(tipsMinor, members, seed);
}