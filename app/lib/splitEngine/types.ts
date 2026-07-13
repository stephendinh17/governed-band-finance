import type { Result } from "../shared/result";

export type MemberId = string;
export type Minor = number;
export type TiebreakSeed = number;

export interface Currency {
  code: string;
  exponent: 0 | 2 | 3;
}

export interface MemberWeight {
  memberId: MemberId;
  weight: number;
}

export type CutModel =
  | { kind: "fixed"; valueMinor: Minor }
  | { kind: "percent"; basisPoints: number }
  | { kind: "extra_share"; shares: number };

export interface GigInput {
  grossMinor: Minor;
  tipsMinor: Minor;
  expenses: Minor[];
  members: MemberWeight[];
  cut: CutModel;
  tipsRule: "equal" | "by_weight";
}

export interface MemberLine {
  memberId: MemberId;
  baseShareMinor: Minor;
  tipsShareMinor: Minor;
  totalMinor: Minor;
}

export interface Breakdown {
  expensesMinor: Minor;
  cutMinor: Minor;
  lines: MemberLine[];
  formulaVersion: string;
  engineVersion: string;
  payloadSchemaVersion: number;
  reconciled: true;
}

export interface DeficitError {
  kind: "deficit";
  message: string;
  basePoolMinor: Minor;
  requiredMinor: Minor;
}

export interface InvalidInputError {
  kind: "invalid_input";
  field: string;
  reason: string;
}

export type SplitEngineError = DeficitError | InvalidInputError;

export const ENGINE_VERSION = "eng-1.0.0";
export const SNAPSHOT_PAYLOAD_VERSION = 1;

export const LEADER_CUT_MEMBER_ID = "__leader_cut__";

export type ComputeSplitFn = (
  input: GigInput,
  seed: TiebreakSeed,
  currency: Currency,
  formulaVersion: string
) => Result<Breakdown, SplitEngineError>;