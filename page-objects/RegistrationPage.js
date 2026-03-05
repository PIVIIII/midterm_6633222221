export class RegistrationPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://demoqa.com/automation-practice-form');

    await this.page.waitForLoadState('domcontentloaded');
  }

  async fillFirstName(name) {
    await this.page.locator('#firstName').fill(name);
  }

  async fillLastName(name) {
    await this.page.locator('#lastName').fill(name);
  }

  async fillEmail(email) {
    await this.page.locator('#userEmail').fill(email);
  }

  async selectGender(gender) {
    if (gender === 'Male')
      await this.page.locator('label[for="gender-radio-1"]').click();

    if (gender === 'Female')
      await this.page.locator('label[for="gender-radio-2"]').click();

    if (gender === 'Other')
      await this.page.locator('label[for="gender-radio-3"]').click();
  }

  async fillMobile(mobile) {
    await this.page.locator('#userNumber').fill(mobile);
  }

  async fillSubjects(subject) {
    const input = this.page.locator('#subjectsInput');

    await input.click();

    await input.fill(subject);

    await this.page.waitForSelector('.subjects-auto-complete__menu');

    await this.page
      .locator('.subjects-auto-complete__option')
      .filter({ hasText: subject })
      .first()
      .click();
  }
  async selectHobby(hobby) {
    if (hobby === 'Sports')
      await this.page.locator('label[for="hobbies-checkbox-1"]').click();

    if (hobby === 'Reading')
      await this.page.locator('label[for="hobbies-checkbox-2"]').click();

    if (hobby === 'Music')
      await this.page.locator('label[for="hobbies-checkbox-3"]').click();
  }

  async uploadPicture(file) {
    await this.page.locator('#uploadPicture').setInputFiles(file);
  }

  async fillAddress(address) {
    await this.page.locator('#currentAddress').fill(address);
  }

  async selectState(state) {
    await this.page.locator('#state').click();

    await this.page.getByText(state, { exact: true }).click();
  }

  async selectCity(city) {
    await this.page.locator('#city').click();

    await this.page.getByRole('option', { name: city }).click();
  }

  async fillForm(user) {
    await this.fillFirstName(user.firstName);
    await this.fillLastName(user.lastName);
    await this.fillEmail(user.email);

    await this.selectGender(user.gender);

    await this.fillMobile(user.mobile);

    for (const subject of user.subjects) {
      await this.fillSubjects(subject);
      await this.page.waitForTimeout(300);
    }

    await this.selectHobby(user.hobby);

    await this.uploadPicture('test-data/test.png');

    await this.fillAddress(user.address);

    await this.selectState(user.state);
    await this.selectCity(user.city);
  }

  async submit() {
    await this.page.locator('#submit').scrollIntoViewIfNeeded();

    await this.page.locator('#submit').click();
  }
}
