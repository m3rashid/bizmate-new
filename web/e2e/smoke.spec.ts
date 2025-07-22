import { test, expect } from "@playwright/test";

test.describe("Smoke Tests", () => {
  test("should load the application", async ({ page }) => {
    // Navigate to the homepage
    await page.goto("/");

    // Verify the page loads without errors
    await page.waitForLoadState("networkidle");

    // Check that the page has content (very basic check)
    const body = page.locator("body");
    await expect(body).toBeVisible();

    // Verify no JavaScript errors (basic check)
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    // Wait a bit to catch any async errors
    await page.waitForTimeout(1000);

    // Filter out common non-critical errors
    const criticalErrors = pageErrors.filter(
      (error) =>
        !error.includes("favicon") &&
        !error.includes("manifest") &&
        !error.includes("Non-Error promise rejection captured"),
    );

    expect(criticalErrors).toHaveLength(0);
  });

  test("should have a valid HTML structure", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Check for basic HTML structure
    const html = page.locator("html");
    const head = page.locator("head");
    const body = page.locator("body");

    await expect(html).toBeVisible();
    await expect(head).toBeAttached();
    await expect(body).toBeVisible();

    // Check for a root div (common in React apps)
    const root = page.locator("#root, [data-reactroot], main, .app");
    await expect(root.first()).toBeVisible();
  });

  test("should be responsive", async ({ page }) => {
    // Test desktop view
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const body = page.locator("body");
    await expect(body).toBeVisible();

    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForLoadState("networkidle");

    await expect(body).toBeVisible();
  });
});
