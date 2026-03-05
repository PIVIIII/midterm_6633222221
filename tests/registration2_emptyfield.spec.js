import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../page-objects/RegistrationPage';

import valid from '../test-data/valid-user.json';
import invalid from '../test-data/invalid-user.json';

test.describe('Student Registration Form2', () => {
  test('Cannot submit when First Name is empty', async ({ page }) => {
    const form = new RegistrationPage(page);
    const user = valid[0];
    const invalidUser = invalid[0];

    await form.open();
    await form.fillForm(user);

    await form.fillFirstName(invalidUser.firstName);

    await form.submit();

    await expect(page.locator('#firstName:invalid')).toBeVisible();

    await expect(
      page.getByText('Thanks for submitting the form'),
    ).not.toBeVisible();
  });

  test('Cannot submit when Last Name is empty', async ({ page }) => {
    const form = new RegistrationPage(page);
    const user = valid[0];
    const invalidUser = invalid[0];

    await form.open();
    await form.fillForm(user);

    await form.fillLastName(invalidUser.lastName);

    await form.submit();

    await expect(page.locator('#lastName:invalid')).toBeVisible();

    await expect(
      page.getByText('Thanks for submitting the form'),
    ).not.toBeVisible();
  });

  test('Cannot submit when Gender is empty', async ({ page }) => {
    const form = new RegistrationPage(page);
    const user = valid[0];

    await form.open();

    await form.fillFirstName(user.firstName);
    await form.fillLastName(user.lastName);
    await form.fillEmail(user.email);

    await form.fillMobile(user.mobile);

    for (const subject of user.subjects) {
      await form.fillSubjects(subject);
      await page.waitForTimeout(300);
    }

    await form.selectHobby(user.hobby);
    await form.uploadPicture('test-data/test.png');

    await form.fillAddress(user.address);
    await form.selectState(user.state);
    await form.selectCity(user.city);

    await form.submit();

    await expect(
      page.getByText('Thanks for submitting the form'),
    ).not.toBeVisible();
  });

  test('Cannot submit when Mobile is empty', async ({ page }) => {
    const form = new RegistrationPage(page);
    const user = valid[0];
    const invalidUser = invalid[0];

    await form.open();
    await form.fillForm(user);

    await form.fillMobile(invalidUser.mobile);

    await form.submit();

    await expect(page.locator('#userNumber:invalid')).toBeVisible();

    await expect(
      page.getByText('Thanks for submitting the form'),
    ).not.toBeVisible();
  });
});
