import { Page, expect } from "@playwright/test";

export const testData = {
  user: {
    validEmail: "test@example.com",
    validPassword: "Test123!@#",
    invalidEmail: "invalid-email",
    weakPassword: "123",
    strongPassword: "StrongPassword123!@#",
    name: "John Doe",
  },
  workspace: {
    name: "Test Workspace",
    description: "A test workspace for e2e testing",
  },
};

// Common page interactions
export class PageHelpers {
  constructor(private page: Page) {}

  /**
   * Wait for the page to be fully loaded
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Fill a form field by various selectors
   */
  async fillField(fieldName: string, value: string) {
    const selectors = [
      `[data-testid="${fieldName}-input"]`,
      `input[name="${fieldName}"]`,
      `input[placeholder*="${fieldName}"]`,
      `input[aria-label*="${fieldName}"]`,
    ];

    for (const selector of selectors) {
      const element = this.page.locator(selector).first();
      if (await element.isVisible()) {
        await element.fill(value);
        return;
      }
    }

    throw new Error(`Could not find field: ${fieldName}`);
  }

  /**
   * Click a button by various selectors
   */
  async clickButton(buttonText: string) {
    const selectors = [
      `[data-testid="${buttonText}-button"]`,
      `button:has-text("${buttonText}")`,
      `[aria-label*="${buttonText}"]`,
      `input[type="submit"][value*="${buttonText}"]`,
    ];

    for (const selector of selectors) {
      const element = this.page.locator(selector).first();
      if (await element.isVisible()) {
        await element.click();
        return;
      }
    }

    throw new Error(`Could not find button: ${buttonText}`);
  }

  /**
   * Wait for and expect an element to be visible
   */
  async expectToBeVisible(selector: string, timeout: number = 5000) {
    const element = this.page.locator(selector);
    await expect(element).toBeVisible({ timeout });
    return element;
  }

  /**
   * Wait for navigation to complete
   */
  async waitForNavigation(url?: string | RegExp) {
    if (url) {
      await expect(this.page).toHaveURL(url);
    }
    await this.waitForPageLoad();
  }

  /**
   * Check for console errors
   */
  async getConsoleErrors(): Promise<string[]> {
    const errors: string[] = [];

    this.page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("favicon") && !msg.text().includes("manifest")) {
        errors.push(msg.text());
      }
    });

    return errors;
  }

  /**
   * Take a screenshot with a custom name
   */
  async takeScreenshot(name: string) {
    await this.page.screenshot({
      path: `e2e-results/screenshots/${name}-${Date.now()}.png`,
      fullPage: true,
    });
  }

  /**
   * Simulate mobile viewport
   */
  async setMobileViewport() {
    await this.page.setViewportSize({ width: 375, height: 667 });
  }

  /**
   * Simulate desktop viewport
   */
  async setDesktopViewport() {
    await this.page.setViewportSize({ width: 1280, height: 720 });
  }

  /**
   * Wait for a loading spinner to disappear
   */
  async waitForLoadingToFinish() {
    const loadingSelectors = ['[data-testid="loading"]', ".loading", ".spinner", '[aria-label*="loading"]'];

    for (const selector of loadingSelectors) {
      const element = this.page.locator(selector).first();
      if (await element.isVisible()) {
        await element.waitFor({ state: "hidden", timeout: 10000 });
      }
    }
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const authIndicators = [
      '[data-testid="user-menu"]',
      ".user-menu",
      '[data-testid="logout-button"]',
      'button:has-text("Logout")',
    ];

    for (const selector of authIndicators) {
      const element = this.page.locator(selector).first();
      if (await element.isVisible()) {
        return true;
      }
    }

    return false;
  }

  /**
   * Mock API responses
   */
  async mockApiResponse(endpoint: string, response: any, status: number = 200) {
    await this.page.route(`**/api/${endpoint}`, (route) => {
      route.fulfill({
        status,
        contentType: "application/json",
        body: JSON.stringify(response),
      });
    });
  }

  /**
   * Intercept and fail API requests
   */
  async failApiRequest(endpoint: string, status: number = 500) {
    await this.page.route(`**/api/${endpoint}`, (route) => {
      route.fulfill({
        status,
        contentType: "application/json",
        body: JSON.stringify({ error: "Test error" }),
      });
    });
  }
}

// Authentication helpers
export class AuthHelpers {
  constructor(
    private page: Page,
    private helpers: PageHelpers,
  ) {}

  /**
   * Perform login with credentials
   */
  async login(email: string = testData.user.validEmail, password: string = testData.user.validPassword) {
    await this.page.goto("/auth/login");
    await this.helpers.fillField("email", email);
    await this.helpers.fillField("password", password);
    await this.helpers.clickButton("Login");
    await this.helpers.waitForNavigation();
  }

  /**
   * Perform registration
   */
  async register(userData: { email?: string; password?: string; name?: string } = {}) {
    const {
      email = testData.user.validEmail,
      password = testData.user.validPassword,
      name = testData.user.name,
    } = userData;

    await this.page.goto("/auth/register");

    // Fill form fields that exist
    try {
      await this.helpers.fillField("name", name);
    } catch {
      // Field might not exist
    }

    try {
      await this.helpers.fillField("lastName", name);
    } catch {
      // Field might not exist
    }

    await this.helpers.fillField("email", email);
    await this.helpers.fillField("password", password);
    await this.helpers.clickButton("Register");
    await this.helpers.waitForNavigation();
  }

  /**
   * Logout user
   */
  async logout() {
    // Look for user menu
    const userMenu = this.page.locator('[data-testid="user-menu"], .user-menu').first();

    if (await userMenu.isVisible()) {
      await userMenu.click();
    }

    await this.helpers.clickButton("Logout");
    await this.helpers.waitForNavigation();
  }

  /**
   * Mock successful authentication
   */
  async mockAuthenticatedState() {
    await this.helpers.mockApiResponse("auth", {
      user: { id: "1", email: testData.user.validEmail, name: testData.user.name },
      token: "mock-jwt-token",
    });
  }
}

// Form validation helpers
export class ValidationHelpers {
  constructor(private page: Page) {}

  /**
   * Check if a field shows validation error
   */
  async hasValidationError(fieldName: string): Promise<boolean> {
    const field = this.page.locator(`[name="${fieldName}"], [data-testid="${fieldName}-input"]`).first();

    // Check HTML5 validation
    const isInvalid = await field.evaluate((el: HTMLInputElement) => !el.validity.valid);

    // Check for custom error messages
    const errorSelectors = [
      `[data-testid="${fieldName}-error"]`,
      `.${fieldName}-error`,
      `[aria-describedby*="${fieldName}"]`,
    ];

    let hasCustomError = false;
    for (const selector of errorSelectors) {
      const errorElement = this.page.locator(selector).first();
      if (await errorElement.isVisible()) {
        hasCustomError = true;
        break;
      }
    }

    return isInvalid || hasCustomError;
  }

  /**
   * Get validation error message
   */
  async getValidationError(fieldName: string): Promise<string> {
    const errorSelectors = [
      `[data-testid="${fieldName}-error"]`,
      `.${fieldName}-error`,
      `[aria-describedby*="${fieldName}"]`,
    ];

    for (const selector of errorSelectors) {
      const errorElement = this.page.locator(selector).first();
      if (await errorElement.isVisible()) {
        const text = await errorElement.textContent();
        return text || "";
      }
    }

    return "";
  }
}

// Accessibility helpers
export class AccessibilityHelpers {
  constructor(private page: Page) {}

  /**
   * Check basic accessibility requirements
   */
  async checkBasicAccessibility() {
    // Check for main landmarks
    const main = this.page.locator('main, [role="main"]').first();
    await expect(main).toBeVisible();

    // Check heading hierarchy
    const h1Elements = await this.page.locator("h1").count();
    expect(h1Elements).toBeGreaterThanOrEqual(1);

    // Check for proper alt text on images
    const images = this.page.locator("img");
    const imageCount = await images.count();

    for (let i = 0; i < imageCount; i++) {
      const img = images.nth(i);
      if (await img.isVisible()) {
        const alt = await img.getAttribute("alt");
        const role = await img.getAttribute("role");

        // Images should have alt text or be decorative
        expect(alt !== null || role === "presentation").toBeTruthy();
      }
    }

    // Check for proper form labels
    const inputs = this.page.locator('input[type="text"], input[type="email"], input[type="password"], textarea');
    const inputCount = await inputs.count();

    for (let i = 0; i < inputCount; i++) {
      const input = inputs.nth(i);
      if (await input.isVisible()) {
        const id = await input.getAttribute("id");
        const ariaLabel = await input.getAttribute("aria-label");
        const ariaLabelledBy = await input.getAttribute("aria-labelledby");

        // Inputs should have labels
        const hasLabel = id ? (await this.page.locator(`label[for="${id}"]`).count()) > 0 : false;
        expect(hasLabel || ariaLabel || ariaLabelledBy).toBeTruthy();
      }
    }
  }

  /**
   * Check keyboard navigation
   */
  async checkKeyboardNavigation() {
    // Test tab navigation
    await this.page.keyboard.press("Tab");

    // Check if focus is visible
    const focusedElement = await this.page.evaluate(() => document.activeElement);
    expect(focusedElement).toBeTruthy();
  }
}

// Performance helpers
export class PerformanceHelpers {
  constructor(private page: Page) {}

  /**
   * Check page load performance
   */
  async checkLoadPerformance(): Promise<{ loadTime: number; resourceCount: number }> {
    const startTime = Date.now();

    await this.page.waitForLoadState("networkidle");

    const loadTime = Date.now() - startTime;

    // Get resource timing information
    const resourceCount = await this.page.evaluate(() => {
      return performance.getEntriesByType("resource").length;
    });

    return { loadTime, resourceCount };
  }

  /**
   * Check for performance issues
   */
  async checkPerformanceIssues() {
    const performance = await this.checkLoadPerformance();

    // Page should load within reasonable time
    expect(performance.loadTime).toBeLessThan(5000);

    // Should not load excessive resources
    expect(performance.resourceCount).toBeLessThan(100);
  }
}

// Create a combined helper class
export class TestUtils {
  public page: PageHelpers;
  public auth: AuthHelpers;
  public validation: ValidationHelpers;
  public accessibility: AccessibilityHelpers;
  public performance: PerformanceHelpers;

  constructor(page: Page) {
    this.page = new PageHelpers(page);
    this.auth = new AuthHelpers(page, this.page);
    this.validation = new ValidationHelpers(page);
    this.accessibility = new AccessibilityHelpers(page);
    this.performance = new PerformanceHelpers(page);
  }
}
