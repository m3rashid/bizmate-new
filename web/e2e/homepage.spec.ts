import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should load homepage successfully", async ({ page }) => {
    await expect(page).toHaveTitle(/Bizmate/);
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.waitForLoadState("networkidle");
    expect(pageErrors).toHaveLength(0);
  });

  test("should display main navigation elements", async ({ page }) => {
    const navigation = page.locator("nav");
    await expect(navigation).toBeVisible();

    const logo = page.locator('[data-testid="logo"], .logo, img[alt*="logo"], img[alt*="Bizmate"]').first();
    await expect(logo).toBeVisible();
  });

  test("should be responsive on mobile devices", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    await expect(page.locator("body")).toBeVisible();

    const mobileMenuButton = page.locator('[data-testid="mobile-menu"], .mobile-menu, [aria-label*="menu"]').first();
    if (await mobileMenuButton.isVisible()) {
      await mobileMenuButton.click();
      const mobileMenu = page.locator('[data-testid="mobile-menu-items"], .mobile-menu-items').first();
      await expect(mobileMenu).toBeVisible();
    }
  });

  test("should handle dark/light theme toggle", async ({ page }) => {
    const themeToggle = page
      .locator('[data-testid="theme-toggle"], [aria-label*="theme"], [aria-label*="dark"], [aria-label*="light"]')
      .first();

    if (await themeToggle.isVisible()) {
      const initialTheme = await page.evaluate(() => {
        return document.documentElement.classList.contains("dark");
      });

      await themeToggle.click();

      const newTheme = await page.evaluate(() => {
        return document.documentElement.classList.contains("dark");
      });

      expect(newTheme).not.toBe(initialTheme);
    }
  });

  test("should have proper accessibility attributes", async ({ page }) => {
    const main = page.locator('main, [role="main"]').first();
    await expect(main).toBeVisible();

    const h1 = page.locator("h1").first();
    if (await h1.isVisible()) {
      await expect(h1).not.toBeEmpty();
    }

    await expect(page.locator('[aria-hidden="true"]:visible')).toHaveCount(0);
  });

  test("should load without console errors", async ({ page }) => {
    const consoleErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("favicon")) {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const criticalErrors = consoleErrors.filter(
      (error) => !error.includes("favicon") && !error.includes("manifest") && !error.includes("404"),
    );

    expect(criticalErrors).toHaveLength(0);
  });

  test("should have proper meta tags for SEO", async ({ page }) => {
    const metaDescription = page.locator('meta[name="description"]');
    const metaViewport = page.locator('meta[name="viewport"]');

    if ((await metaDescription.count()) > 0) {
      const description = await metaDescription.getAttribute("content");
      expect(description).toBeTruthy();
      expect(description!.length).toBeGreaterThan(10);
    }

    if ((await metaViewport.count()) > 0) {
      const viewport = await metaViewport.getAttribute("content");
      expect(viewport).toContain("width=device-width");
    }
  });
});
