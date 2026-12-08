import { expect, Locator, Page } from '@playwright/test';
import { ENV } from '../config/env';
import { BasePage } from './BasePage';

/**
 * Page Object for the Home / String Input page:
 * URL: https://agrichain.com/qa/input
 */
export class InputPage extends BasePage {
  readonly stringInput: Locator;
  readonly submitButton: Locator;
  readonly validationError: Locator;

  constructor(page: Page) {
    super(page);
    // Assumed locators matching the wireframe's placeholder and button text
    this.stringInput = page.getByPlaceholder('Enter String Input...');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.validationError = page.getByTestId('input-error-message');
  }

  async open(): Promise<void> {
    await this.page.goto(ENV.routes.input);
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${ENV.routes.input}$`));
    await this.verifyHeaderVisible();
    await expect(this.stringInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async enterString(value: string): Promise<void> {
    await this.stringInput.fill(value);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async submitString(value: string): Promise<void> {
    await this.enterString(value);
    await this.clickSubmit();
  }

  async submitViaEnterKey(value: string): Promise<void> {
    await this.enterString(value);
    await this.stringInput.press('Enter');
  }

  async verifyInputIsEmpty(): Promise<void> {
    await expect(this.stringInput).toHaveValue('');
  }
}
