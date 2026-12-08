import { test as base, expect } from '@playwright/test';
import { InputPage } from '../pages/InputPage';
import { ResultPage } from '../pages/ResultPage';
import { attachMockAgrichainRoutes } from '../utils/mockAgrichainApp';

type AgriChainFixtures = {
  inputPage: InputPage;
  resultPage: ResultPage;
};

/**
 * Custom Playwright test fixtures providing initialized Page Objects
 * to every test without repetitive setup boilerplate.
 */
export const test = base.extend<AgriChainFixtures>({
  page: async ({ page }, use) => {
    if (process.env.USE_MOCK_APP === 'true') {
      await attachMockAgrichainRoutes(page);
    }
    await use(page);
  },

  inputPage: async ({ page }, use) => {
    await use(new InputPage(page));
  },

  resultPage: async ({ page }, use) => {
    await use(new ResultPage(page));
  },
});

export { expect };
