import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';

test.describe('Student Registration Form4', () => {
  test('Subjects allow multiple tags', async ({ page }) => {
    const form = new RegistrationPage(page);

    await form.open();

    await form.fillSubjects('Maths');
    await form.fillSubjects('Physics');

    await expect(
      page
        .locator('.subjects-auto-complete__multi-value__label')
        .filter({ hasText: 'Maths' }),
    ).toBeVisible();

    await expect(
      page
        .locator('.subjects-auto-complete__multi-value__label')
        .filter({ hasText: 'Physics' }),
    ).toBeVisible();
  });

  test('Subjects tags can be removed', async ({ page }) => {
    const form = new RegistrationPage(page);

    await form.open();

    await form.fillSubjects('Maths');
    await form.fillSubjects('Physics');

    await expect(
      page
        .locator('.subjects-auto-complete__multi-value__label')
        .filter({ hasText: 'Maths' }),
    ).toBeVisible();

    await expect(
      page
        .locator('.subjects-auto-complete__multi-value__label')
        .filter({ hasText: 'Physics' }),
    ).toBeVisible();

    await page
      .locator('.subjects-auto-complete__multi-value')
      .filter({ hasText: 'Maths' })
      .locator('.subjects-auto-complete__multi-value__remove')
      .click();

    await expect(
      page
        .locator('.subjects-auto-complete__multi-value__label')
        .filter({ hasText: 'Maths' }),
    ).not.toBeVisible();

    await expect(
      page
        .locator('.subjects-auto-complete__multi-value__label')
        .filter({ hasText: 'Physics' }),
    ).toBeVisible();
  });
});
