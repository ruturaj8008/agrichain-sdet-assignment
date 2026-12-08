import { expect, Locator, Page } from '@playwright/test';
import { ENV } from '../config/env';
import { BasePage } from './BasePage';

/**
 * Page Object for the Output / Result page:
 * URL: https://agrichain.com/qa/result
 */
export class ResultPage extends BasePage {
  readonly outputLabel: Locator;
  readonly outputValue: Locator;
  readonly backToHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    // Assumed locators matching the wireframe's label, output block, and button
    this.outputLabel = page.getByText('Output is:', { exact: true });
    this.outputValue = page.getByTestId('substring-output');
    this.backToHomeButton = page.getByRole('button', { name: 'Back to Home' });
  }

  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${ENV.routes.result}(\\?.*)?$`));
    await this.verifyHeaderVisible();
    await expect(this.outputLabel).toBeVisible();
    await expect(this.outputValue).toBeVisible();
    await expect(this.backToHomeButton).toBeVisible();
  }

  async getOutputText(): Promise<string> {
    const text = await this.outputValue.textContent();
    return (text ?? '').trim();
  }

  async verifyOutputValue(expectedLength: number): Promise<void> {
    await expect(this.outputValue).toHaveText(String(expectedLength));
  }

  async clickBackToHome(): Promise<void> {
    await this.backToHomeButton.click();
  }
}
