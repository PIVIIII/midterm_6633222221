import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';

test.describe('Student Registration Form6 - Date of Birth', () => {
  test('Date of Birth defaults to current system date', async ({ page }) => {
    const form = new RegistrationPage(page);

    await form.open();

    const dobInput = page.locator('#dateOfBirthInput');

    const today = new Date();

    const day = String(today.getDate()).padStart(2, '0');
    const month = today.toLocaleString('en-US', { month: 'short' });
    const year = today.getFullYear();

    const expectedDate = `${day} ${month} ${year}`;

    await expect(dobInput).toHaveValue(expectedDate);
  });

  test('User can manually select Date of Birth from calendar', async ({
    page,
  }) => {
    const form = new RegistrationPage(page);

    await form.open();

    const dobInput = page.locator('#dateOfBirthInput');

    await dobInput.click();

    await page.locator('.react-datepicker__year-select').selectOption('1995');

    await page.locator('.react-datepicker__month-select').selectOption('4');

    await page.locator('.react-datepicker__day--015').first().click();

    await expect(dobInput).toHaveValue('15 May 1995');
  });
});
