import { test, expect } from "@playwright/test";

const FORBIDDEN_CLAIM_STEMS = [
  "certified",
  "compliant",
  "guaranteed",
  "audit pass",
  "production financial",
  "money movement",
  "banking",
  "custody",
];

test.describe("public evidence panel HTML", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/evidence-panel.html");
    await page.waitForSelector('[data-testid="evidence-panel-root"]', {
      timeout: 15_000,
    });
  });

  test("renders required evidence sections", async ({ page }) => {
    await expect(
      page.locator('[data-testid="evidence-panel-root"]')
    ).toBeVisible();
    await expect(page.locator('[data-testid="delivery-lanes"]')).toBeVisible();
    await expect(page.locator('[data-testid="review-gates"]')).toBeVisible();
    await expect(
      page.locator('[data-testid="selected-controls"]')
    ).toBeVisible();
    await expect(page.locator('[data-testid="residual-risks"]')).toBeVisible();
  });

  test("body text avoids affirmative forbidden claim stems", async ({
    page,
  }) => {
    const bodyText = (await page.locator("body").innerText()).toLowerCase();
    for (const stem of FORBIDDEN_CLAIM_STEMS) {
      expect(bodyText).not.toContain(stem);
    }
  });
});
