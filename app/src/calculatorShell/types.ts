import type {
  Breakdown,
  DeficitError,
  InvalidInputError,
} from "../../lib/splitEngine";
import type { SyntheticGigMeta } from "../data/syntheticFixtures";

export interface FixtureSummary {
  id: string;
  label: string;
}

export interface MemberPayoutRow {
  memberId: string;
  displayName: string;
  role?: string;
  baseDisplay: string;
  tipsDisplay: string;
  totalDisplay: string;
}

export interface ReconciliationTotals {
  grossDisplay: string;
  tipsDisplay: string;
  expensesDisplay: string;
  cutDisplay: string;
  distributedDisplay: string;
  reconciled: true;
}

export interface DeficitPanel {
  message: string;
  basePoolDisplay: string;
  requiredDisplay: string;
}

export interface InvalidInputPanel {
  field: string;
  reason: string;
}

export type CalculatorShellState =
  | {
      status: "success";
      fixtureId: string;
      meta: SyntheticGigMeta;
      breakdown: Breakdown;
      rows: MemberPayoutRow[];
      totals: ReconciliationTotals;
    }
  | {
      status: "deficit";
      fixtureId: string;
      meta: SyntheticGigMeta;
      error: DeficitError;
      panel: DeficitPanel;
    }
  | {
      status: "invalid_input";
      fixtureId: string;
      meta: SyntheticGigMeta;
      error: InvalidInputError;
      panel: InvalidInputPanel;
    };

export interface ShowcasePageModel {
  fixtures: FixtureSummary[];
  selectedFixtureId: string;
  state: CalculatorShellState;
}