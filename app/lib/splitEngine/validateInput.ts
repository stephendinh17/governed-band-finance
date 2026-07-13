import type { Currency, GigInput, InvalidInputError } from "./types";

const CURRENCY_ALLOWLIST: Record<string, 0 | 2 | 3> = {
  USD: 2,
  EUR: 2,
  JPY: 0,
  BHD: 3,
};

const MAX_MEMBERS = 50;

function isIntegerMinor(value: number): boolean {
  return Number.isInteger(value);
}

function invalid(field: string, reason: string): InvalidInputError {
  return { kind: "invalid_input", field, reason };
}

export function validateInput(
  input: GigInput,
  currency: Currency
): InvalidInputError | null {
  if (!isIntegerMinor(input.grossMinor) || input.grossMinor < 0) {
    return invalid("grossMinor", "must be a non-negative integer");
  }
  if (!isIntegerMinor(input.tipsMinor) || input.tipsMinor < 0) {
    return invalid("tipsMinor", "must be a non-negative integer");
  }
  if (input.tipsMinor > input.grossMinor) {
    return invalid("tipsMinor", "must not exceed grossMinor");
  }

  for (let i = 0; i < input.expenses.length; i++) {
    const e = input.expenses[i];
    if (!isIntegerMinor(e) || e < 0) {
      return invalid(`expenses[${i}]`, "must be a non-negative integer");
    }
  }

  if (input.members.length === 0) {
    return invalid("members", "roster must contain at least one member");
  }
  if (input.members.length > MAX_MEMBERS) {
    return invalid("members", `roster must not exceed ${MAX_MEMBERS} members`);
  }

  const seen = new Set<string>();
  for (let i = 0; i < input.members.length; i++) {
    const m = input.members[i];
    if (!m.memberId || typeof m.memberId !== "string") {
      return invalid(`members[${i}].memberId`, "required");
    }
    if (seen.has(m.memberId)) {
      return invalid(`members[${i}].memberId`, "must be unique");
    }
    seen.add(m.memberId);
    if (!Number.isInteger(m.weight) || m.weight < 0) {
      return invalid(`members[${i}].weight`, "must be a non-negative integer");
    }
  }

  if (!(currency.exponent === 0 || currency.exponent === 2 || currency.exponent === 3)) {
    return invalid("currency.exponent", "must be 0, 2, or 3");
  }
  const allowedExponent = CURRENCY_ALLOWLIST[currency.code];
  if (allowedExponent === undefined) {
    return invalid("currency.code", "unsupported currency code for showcase");
  }
  if (currency.exponent !== allowedExponent) {
    return invalid("currency.exponent", "does not match currency code");
  }

  switch (input.cut.kind) {
    case "fixed":
      if (!isIntegerMinor(input.cut.valueMinor) || input.cut.valueMinor < 0) {
        return invalid("cut.valueMinor", "must be a non-negative integer");
      }
      break;
    case "percent":
      if (!Number.isInteger(input.cut.basisPoints)) {
        return invalid("cut.basisPoints", "must be an integer");
      }
      if (input.cut.basisPoints < 0 || input.cut.basisPoints > 10000) {
        return invalid("cut.basisPoints", "must be between 0 and 10000 inclusive");
      }
      break;
    case "extra_share":
      if (!Number.isInteger(input.cut.shares) || input.cut.shares < 0) {
        return invalid("cut.shares", "must be a non-negative integer");
      }
      break;
  }

  if (input.tipsRule !== "equal" && input.tipsRule !== "by_weight") {
    return invalid("tipsRule", "must be equal or by_weight");
  }

  return null;
}