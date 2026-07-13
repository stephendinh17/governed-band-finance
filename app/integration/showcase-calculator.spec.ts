import { test, expect } from "@playwright/test";
import { CLAIM_SAFE_FOOTER_LINES } from "../src/calculatorShell/claimSafeCopy";
import { SIMPLE_GROSS_USD_GOLDEN } from "./fixtures/showcase-browser-golden";

test.describe("public showcase calculator", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/showcase/calculator/");
    await page.waitForSelector(".gbf-header", { timeout: 15_000 });
  });

  test("bundle mounts and clears loading placeholder", async ({ page }) => {
    await expect(page.locator("#gbf-root")).toBeVisible();
    await expect(
      page.getByText("Loading calculator showcase")
    ).toHaveCount(0);
    await expect(page.locator(".gbf-header")).toBeVisible();
  });

  test("fixture selector lists catalog fixtures", async ({ page }) => {
    const select = page.locator("#gbf-fixture-select");
    await expect(select).toBeVisible();
    const optionCount = await select.locator("option").count();
    expect(optionCount).toBeGreaterThanOrEqual(9);
  });

  test("default fixture matches engine-backed golden totals", async ({
    page,
  }) => {
    const golden = SIMPLE_GROSS_USD_GOLDEN;
    await expect(page.locator(".gbf-reconcile")).toContainText(
      golden.reconciliationContains
    );
    await expect(page.locator(".gbf-reconcile")).toHaveAttribute(
      "data-reconciled",
      "true"
    );

    const rows = page.locator("table.gbf-payouts tbody tr");
    await expect(rows).toHaveCount(golden.memberNames.length);
    for (const name of golden.memberNames) {
      await expect(page.locator("table.gbf-payouts")).toContainText(name);
    }
    for (const total of golden.memberTotalDisplays) {
      await expect(page.locator("table.gbf-payouts")).toContainText(total);
    }
    await expect(page.locator("section.gbf-totals")).toContainText(
      golden.grossDisplay
    );
  });

  test("success path shows claim-safe footer caveats", async ({ page }) => {
    const footer = page.locator("footer.gbf-caveats");
    await expect(footer).toBeVisible();
    for (const line of CLAIM_SAFE_FOOTER_LINES) {
      await expect(footer).toContainText(line);
    }
  });

  test("switching fixture updates visible payout or deficit UI", async ({
    page,
  }) => {
    const before = await page.locator("#gbf-root").innerText();
    await page.selectOption("#gbf-fixture-select", "sf-deficit-shortfall");
    await page.waitForFunction(
      (prev) => {
        const root = document.getElementById("gbf-root");
        return root && root.innerText !== prev;
      },
      before,
      { timeout: 10_000 }
    );
    await expect(page.locator("table.gbf-payouts")).toHaveCount(0);
    await expect(page.locator(".gbf-panel-warn")).toBeVisible();
  });

  test("switching to second success fixture changes totals", async ({
    page,
  }) => {
    const beforeGross = await page
      .locator(".gbf-reconcile")
      .innerText();
    await page.selectOption("#gbf-fixture-select", "sf-expenses-waterfall");
    await page.waitForFunction(
      (prev) => {
        const el = document.querySelector(".gbf-reconcile");
        return el && el.textContent !== prev;
      },
      beforeGross,
      { timeout: 10_000 }
    );
    await expect(page.locator("table.gbf-payouts tbody tr")).not.toHaveCount(0);
    await expect(page.locator(".gbf-reconcile")).not.toHaveText(beforeGross);
  });
});