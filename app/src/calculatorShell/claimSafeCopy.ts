/** Frozen public disclaimer strings for the calculate-only showcase shell. */

export const CLAIM_SAFE_FOOTER_LINES: readonly string[] = [
  "Calculate-only demonstration: outputs are computed splits for review, not executed payments.",
  "Synthetic demo scenarios only; amounts and band names are illustrative fixtures, not live gigs.",
  "No money movement, banking, wallets, custody, or in-app settlement.",
  "Not tax, legal, financial, or investment advice. Review outcomes with qualified professionals for your situation.",
] as const;

export const CLAIM_SAFE_FOOTER_HTML = CLAIM_SAFE_FOOTER_LINES.map(
  (line) => `<p class="gbf-caveat">${escapeHtml(line)}</p>`
).join("\n");

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}