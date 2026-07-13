import { execSync } from "node:child_process";
import path from "node:path";

const appDir = path.resolve(__dirname, "..");

function runNpmScript(script: string): void {
  execSync(`npm run ${script}`, {
    cwd: appDir,
    stdio: "inherit",
    env: process.env,
  });
}

export default async function globalSetup(): Promise<void> {
  runNpmScript("build:showcase");
  runNpmScript("sync:evidence-panel");
}