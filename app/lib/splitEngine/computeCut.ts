import type { CutModel, Minor } from "./types";

export function computeCut(cut: CutModel, postExpenseBase: Minor): Minor {
  switch (cut.kind) {
    case "fixed":
      return cut.valueMinor;
    case "percent":
      return Math.floor((postExpenseBase * cut.basisPoints) / 10000);
    case "extra_share":
      throw new Error("extra_share cut is allocated via augmented largestRemainder, not computeCut");
  }
}