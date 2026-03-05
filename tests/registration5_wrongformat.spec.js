import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';

import invalid from '../test-data/invalid-user.json';

test.describe('Student Registration Form5', () => {
  test('Mobile must be 10 digits', async ({ page }) => {
    const form = new RegistrationPage(page);

    await form.open();

    await form.fillMobile(invalid[0].mobile);

    await expect(page.locator('#userNumber:invalid')).toBeVisible();

    await expect(
      page.getByText('Thanks for submitting the form'),
    ).not.toBeVisible();
  });

  test('Email must be valid format', async ({ page }) => {
    const form = new RegistrationPage(page);

    await form.open();

    await form.fillEmail(invalid[0].email);

    await expect(page.locator('#userEmail:invalid')).toBeVisible();

    await expect(
      page.getByText('Thanks for submitting the form'),
    ).not.toBeVisible();
  });
});
