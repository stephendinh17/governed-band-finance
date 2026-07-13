/**
 * One-shot Playwright captures for the public showcase.
 * Requires: npx playwright install chromium
 * Run from repo root with static server on port 3456 (web root app/public).
 */
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const requireFromApp = createRequire(
  path.join(__dirname, "..", "app", "package.json")
);
const { chromium } = requireFromApp("playwright");
const REPO_ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(REPO_ROOT, "evidence", "public", "screenshots");
const BASE = process.env.GBF_CAPTURE_BASE ?? "http://127.0.0.1:3456";

const shots = [
  {
    file: "calculator-desktop.png",
    url: `${BASE}/showcase/calculator/`,
    width: 1280,
    height: 720,
    waitSelector: ".gbf-header",
  },
  {
    file: "calculator-mobile.png",
    url: `${BASE}/showcase/calculator/`,
    width: 390,
    height: 844,
    waitSelector: ".gbf-header",
  },
  {
    file: "evidence-panel-desktop.png",
    url: `${BASE}/evidence-panel.html`,
    width: 1280,
    height: 720,
    waitSelector: '[data-testid="evidence-panel-root"]',
  },
  {
    file: "evidence-panel-mobile.png",
    url: `${BASE}/evidence-panel.html`,
    width: 390,
    height: 844,
    waitSelector: '[data-testid="evidence-panel-root"]',
  },
];

const browser = await chromium.launch();
for (const shot of shots) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(shot.url, { waitUntil: "networkidle" });
  await page.waitForSelector(shot.waitSelector, { timeout: 15000 });
  if (shot.file.startsWith("evidence-panel")) {
    await page.waitForSelector('[data-testid="delivery-lanes"]', { timeout: 5000 });
  }
  await page.screenshot({
    path: path.join(OUT_DIR, shot.file),
    fullPage: shot.file.includes("mobile") && shot.file.includes("evidence"),
  });
  await context.close();
}
await browser.close();
console.log("Captured", shots.length, "screenshots to", OUT_DIR);
