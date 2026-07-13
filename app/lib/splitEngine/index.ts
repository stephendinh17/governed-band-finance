/**
 * Public compute-only split engine API (Issue #4 / Issue #5 consumer).
 * SplitEngineError includes validation errors per Sprint 1 OQ-1.
 */
export { computeSplit } from "./computeSplit";
export {
  ENGINE_VERSION,
  SNAPSHOT_PAYLOAD_VERSION,
  LEADER_CUT_MEMBER_ID,
} from "./types";
export type {
  AllocationMap,
} from "./largestRemainder";
export type {
  Breakdown,
  Currency,
  CutModel,
  DeficitError,
  GigInput,
  InvalidInputError,
  MemberLine,
  MemberWeight,
  Minor,
  SplitEngineError,
  TiebreakSeed,
} from "./types";