import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';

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

    await form.selectState('NCR');
    await form.selectCity('Delhi');

    await expect(
      page.locator('#city').getByText('Delhi', { exact: true }),
    ).toBeVisible();

    await form.selectState('Rajasthan');
    await form.selectCity('Jaipur');

    await expect(
      page.locator('#city').getByText('Jaipur', { exact: true }),
    ).toBeVisible();
  });
});
