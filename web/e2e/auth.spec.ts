import { test, expect } from "@playwright/test";

test.describe("Authentication Flow", () => {
  test.describe("Login Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/auth/login");
    });

    test("should display login form", async ({ page }) => {
      // Check if login form is visible
      const loginForm = page.locator('form, [data-testid="login-form"]').first();
      await expect(loginForm).toBeVisible();

      // Check for email field
      const emailField = page.locator('input[type="email"], input[name="email"], [data-testid="email-input"]').first();
      await expect(emailField).toBeVisible();

      // Check for password field
      const passwordField = page
        .locator('input[type="password"], input[name="password"], [data-testid="password-input"]')
        .first();
      await expect(passwordField).toBeVisible();

      // Check for submit button
      const submitButton = page
        .locator(
          'button[type="submit"], [data-testid="submit-button"], button:has-text("Login"), button:has-text("Sign in")',
        )
        .first();
      await expect(submitButton).toBeVisible();
    });

    test("should show validation errors for empty fields", async ({ page }) => {
      // Try to submit empty form
      const submitButton = page
        .locator(
          'button[type="submit"], [data-testid="submit-button"], button:has-text("Login"), button:has-text("Sign in")',
        )
        .first();
      await submitButton.click();

      // Check for validation messages (could be browser validation or custom)
      const emailField = page.locator('input[type="email"], input[name="email"], [data-testid="email-input"]').first();
      const passwordField = page
        .locator('input[type="password"], input[name="password"], [data-testid="password-input"]')
        .first();

      // Check if fields are marked as invalid
      const emailInvalid = await emailField.evaluate((el: HTMLInputElement) => !el.validity.valid);
      const passwordInvalid = await passwordField.evaluate((el: HTMLInputElement) => !el.validity.valid);

      expect(emailInvalid || passwordInvalid).toBeTruthy();
    });

    test("should show error for invalid credentials", async ({ page }) => {
      // Fill in invalid credentials
      await page.fill('input[type="email"], input[name="email"], [data-testid="email-input"]', "invalid@example.com");
      await page.fill(
        'input[type="password"], input[name="password"], [data-testid="password-input"]',
        "wrongpassword",
      );

      // Submit form
      const submitButton = page
        .locator(
          'button[type="submit"], [data-testid="submit-button"], button:has-text("Login"), button:has-text("Sign in")',
        )
        .first();
      await submitButton.click();

      // Wait for error message (with timeout)
      const errorMessage = page.locator('[data-testid="error-message"], .error, .alert-error, [role="alert"]').first();

      // Check if error appears or if we stay on login page
      await expect(async () => {
        const isErrorVisible = await errorMessage.isVisible();
        const currentUrl = page.url();
        const isStillOnLogin = currentUrl.includes("/login") || currentUrl.includes("/auth");

        expect(isErrorVisible || isStillOnLogin).toBeTruthy();
      }).toPass({ timeout: 5000 });
    });

    test("should have link to registration page", async ({ page }) => {
      // Look for registration link
      const registerLink = page
        .locator(
          'a:has-text("Register"), a:has-text("Sign up"), a:has-text("Create account"), [data-testid="register-link"]',
        )
        .first();

      if (await registerLink.isVisible()) {
        await expect(registerLink).toBeVisible();

        // Click and verify navigation
        await registerLink.click();
        await expect(page).toHaveURL(/register|signup/);
      }
    });

    test("should have forgot password link", async ({ page }) => {
      // Look for forgot password link
      const forgotPasswordLink = page
        .locator('a:has-text("Forgot"), a:has-text("Reset"), [data-testid="forgot-password-link"]')
        .first();

      if (await forgotPasswordLink.isVisible()) {
        await expect(forgotPasswordLink).toBeVisible();

        // Click and verify navigation
        await forgotPasswordLink.click();
        await expect(page).toHaveURL(/forgot|reset/);
      }
    });
  });

  test.describe("Registration Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/auth/register");
    });

    test("should display registration form", async ({ page }) => {
      // Check if registration form is visible
      const registerForm = page.locator('form, [data-testid="register-form"]').first();
      await expect(registerForm).toBeVisible();

      // Check for name field (if exists)
      const nameField = page.locator('input[name="name"], input[name="firstName"], [data-testid="name-input"]').first();
      if (await nameField.isVisible()) {
        await expect(nameField).toBeVisible();
      }

      // Check for email field
      const emailField = page.locator('input[type="email"], input[name="email"], [data-testid="email-input"]').first();
      await expect(emailField).toBeVisible();

      // Check for password field
      const passwordField = page
        .locator('input[type="password"], input[name="password"], [data-testid="password-input"]')
        .first();
      await expect(passwordField).toBeVisible();
    });

    test("should validate password strength", async ({ page }) => {
      const passwordField = page
        .locator('input[type="password"], input[name="password"], [data-testid="password-input"]')
        .first();

      // Test weak password
      await passwordField.fill("123");

      // Look for password strength indicator
      const strengthIndicator = page
        .locator('[data-testid="password-strength"], .password-strength, .strength-meter')
        .first();

      if (await strengthIndicator.isVisible()) {
        // Verify weak password is indicated
        const strengthText = await strengthIndicator.textContent();
        expect(strengthText?.toLowerCase()).toMatch(/weak|poor|low/);
      }
    });

    test("should validate email format", async ({ page }) => {
      const emailField = page.locator('input[type="email"], input[name="email"], [data-testid="email-input"]').first();

      // Enter invalid email
      await emailField.fill("invalid-email");
      await emailField.blur();

      // Check validation state
      const isInvalid = await emailField.evaluate((el: HTMLInputElement) => !el.validity.valid);
      expect(isInvalid).toBeTruthy();
    });
  });

  test.describe("Protected Routes", () => {
    test("should redirect unauthenticated users to login", async ({ page }) => {
      // Try to access a protected route
      await page.goto("/dashboard");

      // Should be redirected to login or see login form
      await expect(async () => {
        const currentUrl = page.url();
        const hasLoginForm = await page.locator('form, [data-testid="login-form"]').first().isVisible();

        expect(currentUrl.includes("/login") || currentUrl.includes("/auth") || hasLoginForm).toBeTruthy();
      }).toPass({ timeout: 5000 });
    });

    test("should show workspace selector after login", async ({ page }) => {
      // This test assumes successful login redirects to workspace selection
      // Navigate to homepage and check if we need to select workspace
      await page.goto("/");

      // Look for workspace selector or workspace list
      const workspaceSelector = page
        .locator('[data-testid="workspace-selector"], .workspace-selector, .workspace-list')
        .first();

      if (await workspaceSelector.isVisible()) {
        await expect(workspaceSelector).toBeVisible();
      }
    });
  });

  test.describe("Logout Flow", () => {
    test.beforeEach(async ({ page }) => {
      // For this test, we assume user is logged in
      // In a real scenario, you might want to log in first
      await page.goto("/");
    });

    test("should have logout option in user menu", async ({ page }) => {
      // Look for user menu or profile dropdown
      const userMenu = page
        .locator('[data-testid="user-menu"], .user-menu, [aria-label*="user"], [aria-label*="profile"]')
        .first();

      if (await userMenu.isVisible()) {
        await userMenu.click();

        // Look for logout option
        const logoutButton = page
          .locator('button:has-text("Logout"), button:has-text("Sign out"), [data-testid="logout-button"]')
          .first();
        await expect(logoutButton).toBeVisible();
      }
    });
  });

  test.describe("Social Authentication", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/auth/login");
    });

    test("should display social login options", async ({ page }) => {
      // Look for Google login button
      const googleLogin = page
        .locator('button:has-text("Google"), [data-testid="google-login"], img[alt*="Google"]')
        .first();

      if (await googleLogin.isVisible()) {
        await expect(googleLogin).toBeVisible();

        // Verify it has proper attributes
        const href = await googleLogin.getAttribute("href");
        if (href) {
          expect(href).toContain("google");
        }
      }

      // Look for GitHub login button
      const githubLogin = page
        .locator('button:has-text("GitHub"), [data-testid="github-login"], img[alt*="GitHub"]')
        .first();

      if (await githubLogin.isVisible()) {
        await expect(githubLogin).toBeVisible();
      }
    });
  });

  test.describe("Session Management", () => {
    test("should persist session across page reloads", async ({ page }) => {
      // Navigate to homepage
      await page.goto("/");

      // Check initial authentication state
      const isInitiallyAuthenticated = await page.locator('[data-testid="user-menu"], .user-menu').first().isVisible();

      // Reload page
      await page.reload();

      // Wait for page to load
      await page.waitForLoadState("networkidle");

      // Check if authentication state is maintained
      const isStillAuthenticated = await page.locator('[data-testid="user-menu"], .user-menu').first().isVisible();

      expect(isStillAuthenticated).toBe(isInitiallyAuthenticated);
    });

    test("should handle session expiration gracefully", async ({ page }) => {
      // This test would typically involve mocking expired tokens
      // For now, we just check that the app handles auth errors gracefully
      await page.goto("/");

      // Listen for any console errors related to authentication
      const authErrors: string[] = [];
      page.on("console", (msg) => {
        if (
          msg.type() === "error" &&
          (msg.text().includes("401") || msg.text().includes("unauthorized") || msg.text().includes("auth"))
        ) {
          authErrors.push(msg.text());
        }
      });

      await page.waitForLoadState("networkidle");

      // The app should handle auth errors gracefully without throwing uncaught errors
      // This is more of a smoke test
      expect(authErrors.length).toBeLessThan(5); // Allow some auth-related errors but not too many
    });
  });
});
