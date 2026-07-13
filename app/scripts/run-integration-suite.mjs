import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, "..");

const pw = spawnSync(
  "npx",
  ["playwright", "test"],
  {
    cwd: appDir,
    shell: true,
    env: process.env,
    encoding: "utf8",
  }
);

if (pw.stdout) process.stdout.write(pw.stdout);
if (pw.stderr) process.stderr.write(pw.stderr);

const exitCode = pw.status ?? 1;
const status = exitCode === 0 ? "PASS" : "FAIL";
const passedMatch = `${pw.stdout ?? ""}${pw.stderr ?? ""}`.match(
  /(\d+) passed/
);
const testCount =
  passedMatch?.[1] ?? (status === "PASS" ? "unknown" : "failed");

const evidence = spawnSync(
  process.execPath,
  [
    path.join(__dirname, "write-integration-evidence.mjs"),
    status,
    testCount,
  ],
  { cwd: appDir, stdio: "inherit" }
);

if (evidence.status !== 0) {
  process.exit(evidence.status ?? 1);
}

process.exit(exitCode);