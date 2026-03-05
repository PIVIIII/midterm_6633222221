import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';

import valid from '../test-data/valid-user.json';

test.describe('Student Registration Form1', () => {
  test('Submit form successfully', async ({ page }) => {
    const form = new RegistrationPage(page);
    const user = valid[0];

    await form.open();
    await form.fillForm(user);

    await form.submit();

    await expect(
      page.getByText('Thanks for submitting the form'),
    ).toBeVisible();
  });
});
