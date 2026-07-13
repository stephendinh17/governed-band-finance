import { defineConfig, devices } from "@playwright/test";

const port = 3456;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "integration",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [["list"]],
  timeout: 30_000,
  use: {
    baseURL,
    trace: "off",
    ...devices["Desktop Chrome"],
  },
  globalSetup: require.resolve("./scripts/integration-global-setup.ts"),
  webServer: {
    command: `npx serve public -l ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});