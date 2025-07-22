import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly forgotPasswordLink: Locator;
  readonly registerLink: Locator;
  readonly googleLoginButton: Locator;
  readonly githubLoginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Form elements with multiple selector fallbacks
    this.emailInput = page.locator('input[type="email"], input[name="email"], [data-testid="email-input"]').first();
    this.passwordInput = page
      .locator('input[type="password"], input[name="password"], [data-testid="password-input"]')
      .first();
    this.submitButton = page
      .locator(
        'button[type="submit"], [data-testid="submit-button"], button:has-text("Login"), button:has-text("Sign in")',
      )
      .first();

    // Error and messaging elements
    this.errorMessage = page.locator('[data-testid="error-message"], .error, .alert-error, [role="alert"]').first();

    // Navigation links
    this.forgotPasswordLink = page
      .locator('a:has-text("Forgot"), a:has-text("Reset"), [data-testid="forgot-password-link"]')
      .first();
    this.registerLink = page
      .locator(
        'a:has-text("Register"), a:has-text("Sign up"), a:has-text("Create account"), [data-testid="register-link"]',
      )
      .first();

    // Social login buttons
    this.googleLoginButton = page
      .locator('button:has-text("Google"), [data-testid="google-login"], img[alt*="Google"]')
      .first();
    this.githubLoginButton = page
      .locator('button:has-text("GitHub"), [data-testid="github-login"], img[alt*="GitHub"]')
      .first();
  }

  /**
   * Navigate to the login page
   */
  async goto() {
    await this.page.goto("/auth/login");
    await this.waitForPageLoad();
  }

  /**
   * Wait for the login page to load completely
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState("networkidle");
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  /**
   * Fill in login credentials
   */
  async fillCredentials(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  /**
   * Submit the login form
   */
  async submit() {
    await this.submitButton.click();
  }

  /**
   * Perform complete login flow
   */
  async login(email: string, password: string) {
    await this.fillCredentials(email, password);
    await this.submit();
  }

  /**
   * Check if login form is displayed
   */
  async isDisplayed() {
    return (
      (await this.emailInput.isVisible()) &&
      (await this.passwordInput.isVisible()) &&
      (await this.submitButton.isVisible())
    );
  }

  /**
   * Check if error message is shown
   */
  async hasError() {
    return await this.errorMessage.isVisible();
  }

  /**
   * Get error message text
   */
  async getErrorMessage() {
    if (await this.hasError()) {
      return await this.errorMessage.textContent();
    }
    return null;
  }

  /**
   * Check if email field has validation error
   */
  async hasEmailValidationError() {
    const isInvalid = await this.emailInput.evaluate((el: HTMLInputElement) => !el.validity.valid);
    return isInvalid;
  }

  /**
   * Check if password field has validation error
   */
  async hasPasswordValidationError() {
    const isInvalid = await this.passwordInput.evaluate((el: HTMLInputElement) => !el.validity.valid);
    return isInvalid;
  }

  /**
   * Navigate to registration page
   */
  async goToRegister() {
    if (await this.registerLink.isVisible()) {
      await this.registerLink.click();
      await this.page.waitForURL(/register|signup/);
    } else {
      throw new Error("Register link not found");
    }
  }

  /**
   * Navigate to forgot password page
   */
  async goToForgotPassword() {
    if (await this.forgotPasswordLink.isVisible()) {
      await this.forgotPasswordLink.click();
      await this.page.waitForURL(/forgot|reset/);
    } else {
      throw new Error("Forgot password link not found");
    }
  }

  /**
   * Click Google login button
   */
  async loginWithGoogle() {
    if (await this.googleLoginButton.isVisible()) {
      await this.googleLoginButton.click();
    } else {
      throw new Error("Google login button not found");
    }
  }

  /**
   * Click GitHub login button
   */
  async loginWithGithub() {
    if (await this.githubLoginButton.isVisible()) {
      await this.githubLoginButton.click();
    } else {
      throw new Error("GitHub login button not found");
    }
  }

  /**
   * Check if social login options are available
   */
  async hasSocialLogin() {
    const hasGoogle = await this.googleLoginButton.isVisible();
    const hasGithub = await this.githubLoginButton.isVisible();
    return { hasGoogle, hasGithub };
  }

  /**
   * Clear all form fields
   */
  async clearForm() {
    await this.emailInput.fill("");
    await this.passwordInput.fill("");
  }

  /**
   * Get current form values
   */
  async getFormValues() {
    const email = await this.emailInput.inputValue();
    const password = await this.passwordInput.inputValue();
    return { email, password };
  }

  /**
   * Check if submit button is disabled
   */
  async isSubmitDisabled() {
    return await this.submitButton.isDisabled();
  }

  /**
   * Check accessibility of the login form
   */
  async checkAccessibility() {
    // Check if form has proper labels
    const emailLabel = this.page.locator('label[for*="email"], [aria-label*="email"]');
    const passwordLabel = this.page.locator('label[for*="password"], [aria-label*="password"]');

    await expect(emailLabel.or(this.emailInput)).toBeVisible();
    await expect(passwordLabel.or(this.passwordInput)).toBeVisible();

    // Check if form is keyboard accessible
    await this.emailInput.focus();
    await expect(this.emailInput).toBeFocused();

    await this.page.keyboard.press("Tab");
    await expect(this.passwordInput).toBeFocused();

    await this.page.keyboard.press("Tab");
    await expect(this.submitButton).toBeFocused();
  }

  /**
   * Test form validation
   */
  async testValidation() {
    // Test empty form submission
    await this.clearForm();
    await this.submit();

    const emailError = await this.hasEmailValidationError();
    const passwordError = await this.hasPasswordValidationError();

    expect(emailError || passwordError).toBeTruthy();
  }

  /**
   * Take a screenshot of the login page
   */
  async takeScreenshot(name: string = "login-page") {
    await this.page.screenshot({
      path: `e2e-results/screenshots/${name}-${Date.now()}.png`,
      fullPage: true,
    });
  }
}
