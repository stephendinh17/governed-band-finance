import { computeSplit } from "../../lib/splitEngine";
import type { SyntheticFixture } from "../data/syntheticFixtures";
import { formatMinor } from "./formatMinor";
import type {
  CalculatorShellState,
  DeficitPanel,
  InvalidInputPanel,
  MemberPayoutRow,
  ReconciliationTotals,
} from "./types";

export function runFixtureCalculation(
  fixture: SyntheticFixture
): CalculatorShellState {
  const result = computeSplit(
    fixture.input,
    fixture.seed,
    fixture.currency,
    fixture.formulaVersion
  );

  const base = {
    fixtureId: fixture.id,
    meta: fixture.meta,
  };

  if (!result.ok) {
    if (result.error.kind === "deficit") {
      const panel: DeficitPanel = {
        message: result.error.message,
        basePoolDisplay: formatMinor(
          result.error.basePoolMinor,
          fixture.currency
        ),
        requiredDisplay: formatMinor(
          result.error.requiredMinor,
          fixture.currency
        ),
      };
      return { status: "deficit", ...base, error: result.error, panel };
    }
    const panel: InvalidInputPanel = {
      field: result.error.field,
      reason: result.error.reason,
    };
    return {
      status: "invalid_input",
      ...base,
      error: result.error,
      panel,
    };
  }

  const breakdown = result.value;
  const nameById = new Map(
    fixture.members.map((m) => [m.memberId, m] as const)
  );

  const rows: MemberPayoutRow[] = breakdown.lines.map((line) => {
    const member = nameById.get(line.memberId);
    return {
      memberId: line.memberId,
      displayName: member?.displayName ?? line.memberId,
      role: member?.role,
      baseDisplay: formatMinor(line.baseShareMinor, fixture.currency),
      tipsDisplay: formatMinor(line.tipsShareMinor, fixture.currency),
      totalDisplay: formatMinor(line.totalMinor, fixture.currency),
    };
  });

  const distributedMinor =
    breakdown.lines.reduce((s, l) => s + l.totalMinor, 0) +
    breakdown.cutMinor +
    breakdown.expensesMinor;

  const totals: ReconciliationTotals = {
    grossDisplay: formatMinor(fixture.input.grossMinor, fixture.currency),
    tipsDisplay: formatMinor(fixture.input.tipsMinor, fixture.currency),
    expensesDisplay: formatMinor(breakdown.expensesMinor, fixture.currency),
    cutDisplay: formatMinor(breakdown.cutMinor, fixture.currency),
    distributedDisplay: formatMinor(distributedMinor, fixture.currency),
    reconciled: breakdown.reconciled,
  };

  return {
    status: "success",
    ...base,
    breakdown,
    rows,
    totals,
  };
}