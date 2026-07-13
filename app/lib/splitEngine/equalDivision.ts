import { largestRemainder } from "./largestRemainder";
import type { MemberWeight, TiebreakSeed } from "./types";

export function equalDivision(
  total: number,
  members: MemberWeight[],
  seed: TiebreakSeed
): Record<string, number> {
  const unitWeights = members.map((m) => ({ memberId: m.memberId, weight: 1 }));
  return largestRemainder(total, unitWeights, seed);
}