import { test, expect } from '../src/fixtures/pageFixtures';
import { SUBSTRING_TEST_DATA } from '../src/data/substringTestData';

test.describe('AgriChain Longest Unique Substring Web Flow', () => {
  test('TC_AUTO_01: verifies longest substring length for standard repeating input', async ({
    inputPage,
    resultPage,
  }) => {
    await inputPage.open();
    await inputPage.submitString('abcabcbb');

    await resultPage.verifyPageLoaded();
    await resultPage.verifyOutputValue(3);
  });

  for (const scenario of SUBSTRING_TEST_DATA) {
    test(`${scenario.id} [Data-Driven]: ${scenario.description}`, async ({
      inputPage,
      resultPage,
    }) => {
      await inputPage.open();
      await inputPage.submitString(scenario.input);

      await resultPage.verifyPageLoaded();
      await resultPage.verifyOutputValue(scenario.expectedLength);
    });
  }

  test('TC_AUTO_14: Back to Home button navigates back to input page with empty field', async ({
    inputPage,
    resultPage,
  }) => {
    await inputPage.open();
    await inputPage.submitString('abcabcbb');

    await resultPage.verifyPageLoaded();
    await resultPage.verifyOutputValue(3);

    await resultPage.clickBackToHome();

    await inputPage.verifyPageLoaded();
    await inputPage.verifyInputIsEmpty();
  });

  test('TC_AUTO_19: pressing Enter key inside input submits the string', async ({
    inputPage,
    resultPage,
  }) => {
    await inputPage.open();
    await inputPage.submitViaEnterKey('dvdf');

    await resultPage.verifyPageLoaded();
    await resultPage.verifyOutputValue(3);
  });

  test('TC_AUTO_22: treats XSS payload as plain text without executing scripts', async ({
    page,
    inputPage,
    resultPage,
  }) => {
    let dialogTriggered = false;
    page.on('dialog', async (dialog) => {
      dialogTriggered = true;
      await dialog.dismiss();
    });

    await inputPage.open();
    await inputPage.submitString('<script>alert(1)</script>');

    await resultPage.verifyPageLoaded();
    expect(dialogTriggered).toBe(false);

    const displayedOutput = Number(await resultPage.getOutputText());
    expect(Number.isInteger(displayedOutput)).toBe(true);
    expect(displayedOutput).toBeGreaterThan(0);
  });
});
