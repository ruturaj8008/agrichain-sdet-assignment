import { expect, Locator, Page } from '@playwright/test';

/**
 * BasePage encapsulates the shared header present across both
 * /qa/input and /qa/result pages as shown in the wireframes.
 *
 * Assumed locators follow accessible role/semantic conventions
 * with data-testid fallbacks where helpful.
 */
export abstract class BasePage {
  protected readonly page: Page;

  readonly logoImage: Locator;
  readonly brandHeading: Locator;
  readonly loginLink: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoImage = page.getByTestId('agrichain-logo');
    this.brandHeading = page.getByRole('heading', { name: 'Agrichain' });
    this.loginLink = page.getByRole('link', { name: 'Login' });
    this.registerLink = page.getByRole('link', { name: 'Register' });
  }

  async verifyHeaderVisible(): Promise<void> {
    await expect(this.logoImage).toBeVisible();
    await expect(this.brandHeading).toBeVisible();
    await expect(this.loginLink).toBeVisible();
    await expect(this.registerLink).toBeVisible();
  }

  async clickLogin(): Promise<void> {
    await this.loginLink.click();
  }

  async clickRegister(): Promise<void> {
    await this.registerLink.click();
  }
}
