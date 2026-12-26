import { expect, Page } from '@playwright/test';

export class StudentRegistrationPage {
  constructor(private readonly page: Page) {}

  // Created By AI
  async navigate() {
    await this.page.goto('https://ui.rexjones2.com/practice-form');
    await expect(this.page.getByRole('heading', { name: 'Practice Form' })).toBeVisible();
  }

  // Created By AI
  async enterPersonalDetails(
    firstName: string,
    lastName: string,
    email: string,
    mobile: string,
    address: string,
  ) {
    await this.page.locator('#first_name').fill(firstName);
    await this.page.locator('#last_name').fill(lastName);
    await this.page.locator('#email').fill(email);
    await this.page.locator('#mobile').fill(mobile);
    await this.page.locator('#current_address').fill(address);
  }

  // Created By AI
  async enterFirstName(firstName: string) {
    await this.page.locator('#first_name').fill(firstName);
  }

  // Created By AI
  async enterLastName(lastName: string) {
    await this.page.locator('#last_name').fill(lastName);
  }

  // Created By AI
  async clearNameFields() {
    await this.page.locator('#first_name').clear();
    await this.page.locator('#last_name').clear();
  }

  // Created By AI
  async verifyNameRequiredErrors(
    firstNameVisible: boolean,
    lastNameVisible: boolean,
  ) {
    const firstNameError = this.page.getByText('First Name is a required field', { exact: true });
    const lastNameError = this.page.getByText('Last Name is a required field', { exact: true });

    if (firstNameVisible) {
      await expect(firstNameError).toBeVisible();
    } else {
      await expect(firstNameError).not.toBeVisible();
    }

    if (lastNameVisible) {
      await expect(lastNameError).toBeVisible();
    } else {
      await expect(lastNameError).not.toBeVisible();
    }
  }

  // Created By AI
  async verifySubmissionBlocked() {
    await expect(this.page.getByRole('dialog', { name: 'Thanks for submitting the form' })).not.toBeVisible();
  }

  // Created By AI
  async selectGender(gender: 'Male' | 'Female' | 'Other') {
    const testId = gender.toLowerCase();
    await this.page.getByTestId(testId).check();
  }

  // Created By AI
  async selectProgrammingLanguages(languages: Array<'Java' | 'Python' | 'JavaScript' | 'TypeScript' | 'C#'>) {
    for (const language of languages) {
      await this.page.locator(`[id="${language}"]`).check();
    }
  }

  // Created By AI
  async enterDateOfBirth(date: string) {
    await this.page.locator('.react-datepicker__input-container input').fill(date);
  }

  // Created By AI
  async selectLocation(country: string, state: string, city: string) {
    await this.page.locator('select.country').selectOption({ label: country });
    await this.page.locator('select.state').selectOption({ label: state });
    // Created By AI: Diagnostic update - select.cityx was replaced with the live DOM City's select.city selector.
    await this.page.locator('select.city').selectOption({ label: city });
  }

  // Created By AI
  async submit() {
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }

  // Created By AI
  async verifyConfirmation(expected: Record<string, string>) {
    const dialog = this.page.getByRole('dialog', { name: 'Thanks for submitting the form' });
    await expect(dialog).toBeVisible();

    for (const [label, value] of Object.entries(expected)) {
      const row = dialog.getByRole('row').filter({ hasText: label });
      await expect(row.getByRole('cell').nth(1)).toHaveText(value);
    }
  }
}
