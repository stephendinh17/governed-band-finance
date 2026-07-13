import type { Currency } from "../../lib/splitEngine";

/**
 * Display-only formatting from minor integers and currency exponent.
 * Does not perform split, rounding policy, or reconciliation arithmetic.
 */
export function formatMinor(minor: number, currency: Currency): string {
  const { code, exponent } = currency;
  if (exponent === 0) {
    return `${minor.toLocaleString("en-US")} ${code}`;
  }
  const major = minor / Math.pow(10, exponent);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: code,
    minimumFractionDigits: exponent,
    maximumFractionDigits: exponent,
  }).format(major);
}