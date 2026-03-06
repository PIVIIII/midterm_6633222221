import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';
import cityState from '../test-data/city-state.json';

test.describe('Student Registration Form3', () => {
  test('City dropdown is empty before selecting State', async ({ page }) => {
    const form = new RegistrationPage(page);

    await form.open();

    await expect(page.locator('#city')).toContainText('');
  });

  test('City dropdown options change based on selected State', async ({
    page,
  }) => {
    const form = new RegistrationPage(page);

    await form.open();

    for (const data of cityState) {
      await form.selectState(data.state);

      await page.locator('#city').click();

      for (const city of data.cities) {
        await expect(page.getByRole('option', { name: city })).toBeVisible();
      }
    }
  });
});
