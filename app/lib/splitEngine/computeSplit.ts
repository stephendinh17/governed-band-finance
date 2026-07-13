import { allocateTips } from "./allocateTips";
import { computeCut } from "./computeCut";
import { equalDivision } from "./equalDivision";
import { largestRemainder } from "./largestRemainder";
import { validateInput } from "./validateInput";
import { Err, Ok } from "../shared/result";
import type {
  Breakdown,
  Currency,
  GigInput,
  SplitEngineError,
  TiebreakSeed,
} from "./types";
import {
  ENGINE_VERSION,
  LEADER_CUT_MEMBER_ID,
  SNAPSHOT_PAYLOAD_VERSION,
} from "./types";
import type { Result } from "../shared/result";

function assertReconciliation(
  breakdown: Omit<Breakdown, "reconciled">,
  grossMinor: number
): void {
  const baseSum = breakdown.lines.reduce((s, l) => s + l.baseShareMinor, 0);
  const tipsSum = breakdown.lines.reduce((s, l) => s + l.tipsShareMinor, 0);
  const total =
    baseSum + breakdown.cutMinor + breakdown.expensesMinor + tipsSum;
  if (total !== grossMinor) {
    throw new Error(
      `G-1 reconciliation failed: ${total} !== ${grossMinor}`
    );
  }
}

export function computeSplit(
  input: GigInput,
  seed: TiebreakSeed,
  currency: Currency,
  formulaVersion: string
): Result<Breakdown, SplitEngineError> {
  const validationError = validateInput(input, currency);
  if (validationError) {
    return Err(validationError);
  }

  const basePool = input.grossMinor - input.tipsMinor;
  const expensesMinor = input.expenses.reduce((s, e) => s + e, 0);

  const fixedCut =
    input.cut.kind === "fixed" ? input.cut.valueMinor : 0;
  if (expensesMinor + fixedCut > basePool) {
    return Err({
      kind: "deficit",
      message: "expenses plus fixed cut exceed base pool",
      basePoolMinor: basePool,
      requiredMinor: expensesMinor + fixedCut,
    });
  }

  const postExpenseBase = basePool - expensesMinor;
  let cutMinor: number;
  let baseShares: Record<string, number>;

  if (input.cut.kind === "extra_share") {
    const augmented = [
      ...input.members,
      {
        memberId: LEADER_CUT_MEMBER_ID,
        weight: input.cut.shares,
      },
    ];
    const alloc = largestRemainder(postExpenseBase, augmented, seed);
    cutMinor = alloc[LEADER_CUT_MEMBER_ID] ?? 0;
    baseShares = {};
    for (const m of input.members) {
      baseShares[m.memberId] = alloc[m.memberId] ?? 0;
    }
  } else {
    cutMinor = computeCut(input.cut, postExpenseBase);
    const distributable = postExpenseBase - cutMinor;
    const weightSum = input.members.reduce((s, m) => s + m.weight, 0);
    baseShares =
      weightSum === 0
        ? equalDivision(distributable, input.members, seed)
        : largestRemainder(distributable, input.members, seed);
  }

  const tipsShares = allocateTips(
    input.tipsMinor,
    input.tipsRule,
    input.members,
    seed
  );

  const lines = input.members.map((m) => {
    const baseShareMinor = baseShares[m.memberId] ?? 0;
    const tipsShareMinor = tipsShares[m.memberId] ?? 0;
    return {
      memberId: m.memberId,
      baseShareMinor,
      tipsShareMinor,
      totalMinor: baseShareMinor + tipsShareMinor,
    };
  });

  const partial: Omit<Breakdown, "reconciled"> = {
    expensesMinor,
    cutMinor,
    lines,
    formulaVersion,
    engineVersion: ENGINE_VERSION,
    payloadSchemaVersion: SNAPSHOT_PAYLOAD_VERSION,
  };

  assertReconciliation(partial, input.grossMinor);

  return Ok({
    ...partial,
    reconciled: true,
  });
}