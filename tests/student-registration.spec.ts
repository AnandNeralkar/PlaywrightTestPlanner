import { expect, test, Page } from '@playwright/test';

const formUrl = 'https://ui.rexjones2.com/practice-form';
const loginUrl = 'https://ui.rexjones2.com/login';

async function openForm(page: Page) {
  await page.goto(formUrl);

  if (!(await page.getByRole('heading', { name: 'Practice Form' }).isVisible().catch(() => false))) {
    await page.goto(loginUrl);
    await page.getByRole('textbox', { name: 'Username' }).fill('Success');
    await page.getByRole('textbox', { name: 'Password' }).fill('Success3400');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.goto(formUrl);
  }

  await expect(page.getByRole('heading', { name: 'Practice Form' })).toBeVisible();
}

async function fillRequired(page: Page) {
  await page.locator('#first_name').fill('Alex');
  await page.locator('#last_name').fill('Morgan');
  await page.getByTestId('male').check();
  await page.locator('#TypeScript').check();
}

async function expectConfirmationValue(page: Page, label: string, value: string) {
  const dialog = page.getByRole('dialog', { name: 'Thanks for submitting the form' });
  await expect(dialog).toBeVisible();
  const row = dialog.getByRole('row').filter({ hasText: label });
  await expect(row.getByRole('cell').nth(1)).toHaveText(value);
}

test.beforeEach(async ({ page }) => {
  await openForm(page);
});

test('TC-01: happy path — full valid registration', async ({ page }) => {
  await page.locator('#first_name').fill('Alex');
  await page.locator('#last_name').fill('Morgan');
  await page.getByTestId('male').check();
  await page.locator('#mobile').fill('9876543210');
  await page.locator('#email').fill('alex.morgan@example.com');
  await page.locator('.react-datepicker__input-container input').fill('1995-06-15');
  await page.locator('#current_address').fill('123 Main Street, Bengaluru');
  await page.locator('#TypeScript').check();
  await page.locator('select.country').selectOption({ label: 'India' });
  await page.locator('select.state').selectOption({ label: 'Karnataka' });
  await page.locator('select.city').selectOption({ label: 'Bengaluru' });

  await page.getByRole('button', { name: 'Submit' }).click();

  await expectConfirmationValue(page, 'Student Name', 'Alex Morgan');
  await expectConfirmationValue(page, 'Student Email', 'alex.morgan@example.com');
  await expectConfirmationValue(page, 'Gender', 'Male');
  await expectConfirmationValue(page, 'Mobile', '9876543210');
  await expectConfirmationValue(page, 'Date of Birth', '15 June, 1995');
  await expectConfirmationValue(page, 'Address', '123 Main Street, Bengaluru');
  await expectConfirmationValue(page, 'Programming Language', 'TypeScript');
  await expectConfirmationValue(page, 'Country', 'India');
  await expectConfirmationValue(page, 'State / Province', 'Karnataka');
  await expectConfirmationValue(page, 'City / County', 'Bengaluru');
});

test('TC-02: required fields only', async ({ page }) => {
  await fillRequired(page);
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByRole('dialog', { name: 'Thanks for submitting the form' })).toBeVisible();
});

test('TC-03: required field validation', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByText('First Name is a required field', { exact: true })).toBeVisible();
  await expect(page.getByText('Last Name is a required field', { exact: true })).toBeVisible();
  await expect(page.getByText('Gender is a required field', { exact: true })).toBeVisible();
  await expect(page.getByText('Programming Language is a required field', { exact: true })).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Thanks for submitting the form' })).not.toBeVisible();
});

test('TC-04: field constraints', async ({ page }) => {
  await fillRequired(page);

  const mobile = page.locator('#mobile');
  await expect(mobile).toHaveAttribute('maxlength', '10');
  await mobile.fill('123456789012');
  await expect(mobile).toHaveValue('1234567890');

  const dob = page.locator('.react-datepicker__input-container input');
  await dob.fill('');
  await expect(dob).toBeEmpty();

  const email = page.locator('#email');
  await email.fill('notanemail');
  await expect(email).toHaveValue('notanemail');
  await expect(email).toHaveAttribute('type', 'text');
});

test('TC-05: cascading dropdowns', async ({ page }) => {
  const country = page.locator('select.country');
  const state = page.locator('select.state');
  const city = page.locator('select.city');

  await expect(country.locator('option')).toContainText(['Select Country:', 'India', 'Canada', 'USA']);
  await country.selectOption({ label: 'India' });
  await expect(state.locator('option').first()).toHaveText('Select State / Province:');
  await expect(state.locator('option')).toContainText(['Karnataka']);
  await state.selectOption({ label: 'Karnataka' });
  await expect(city.locator('option').first()).toHaveText('Select City / County:');
  await expect(city.locator('option')).toContainText(['Bengaluru']);

  await country.selectOption({ label: 'Canada' });
  await expect(country).toHaveValue('Canada');
  await expect(city.locator('option')).toHaveCount(1);

  await country.selectOption({ label: 'USA' });
  await expect.poll(async () => state.locator('option').count()).toBeGreaterThan(1);
  await expect(state.locator('option').first()).toContainText('Select');
  await expect(city.locator('option')).toHaveCount(1);
});

test('TC-06: multi-select languages and date picker', async ({ page }) => {
  await page.locator('#first_name').fill('Jamie');
  await page.locator('#last_name').fill('Lee');
  await page.getByTestId('female').check();
  await page.locator('#TypeScript').check();
  await page.locator('#JavaScript').check();
  await page.locator('#Python').check();
  await page.locator('.react-datepicker__input-container input').fill('1998-08-20');

  await page.getByRole('button', { name: 'Submit' }).click();

  await expectConfirmationValue(page, 'Student Name', 'Jamie Lee');
  await expectConfirmationValue(page, 'Date of Birth', '20 August, 1998');
  await expectConfirmationValue(
    page,
    'Programming Language',
    'TypeScript,JavaScript,Python',
  );
});
