/**
 * Writes claim-safe integration run summary for public process evidence.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, "..");
const repoRoot = path.resolve(appDir, "..");
const outPath = path.join(
  repoRoot,
  "evidence",
  "public",
  "tests",
  "integration-run-summary.md"
);

const status = process.argv[2] === "PASS" ? "PASS" : "FAIL";
const testCount = process.argv[3] ?? "unknown";
const utc = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
const publicPathspec = [
  ".",
  ":(exclude)evidence/public/tests/integration-run-summary.md",
  ":(exclude)evidence/public/tests/verify-run-summary.md",
];

function gitText(args) {
  const result = spawnSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    windowsHide: true,
  });
  return result.status === 0 ? result.stdout.trim() : null;
}

const gitBaseCommit = gitText(["rev-parse", "--short", "HEAD"]) ?? "unknown";
const gitDiff = spawnSync(
  "git",
  ["diff", "--quiet", "HEAD", "--", ...publicPathspec],
  { cwd: repoRoot, windowsHide: true }
);
const untrackedFiles = gitText([
  "ls-files",
  "--others",
  "--exclude-standard",
  "--",
  ...publicPathspec,
]);
const workingTreeState =
  gitDiff.status === null || gitDiff.status > 1 || untrackedFiles === null
    ? "unknown"
    : gitDiff.status === 1 || untrackedFiles.length > 0
      ? "dirty"
      : "clean";

const lines = [
  "---",
  "doc_id: gbf-public-integration-run-summary-v1",
  "artifact_type: INTEGRATION_TEST_RUN_SUMMARY",
  `issued_at: ${utc}`,
  "status: RECORDED",
  "scope: public showcase browser integration regression",
  "---",
  "",
  "# Public showcase integration run",
  "",
  `- run_at_utc: ${utc}`,
  `- exit_status: ${status}`,
  `- playwright_tests: ${testCount}`,
  `- command: npm run test:integration (from app/)`,
  `- git_base_commit: ${gitBaseCommit}`,
  `- working_tree_state: ${workingTreeState}`,
  "",
  "Surfaces exercised:",
  "- `/showcase/calculator/` (bundled compute shell)",
  "- `/evidence-panel.html` (synced static evidence panel)",
  "",
  "This summary supports **selected-control partial / process evidence** only — not certification, compliance, audit pass, or production readiness.",
  "",
];

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join("\n"), "utf8");
