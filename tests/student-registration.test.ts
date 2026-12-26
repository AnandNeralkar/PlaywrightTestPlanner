// Created By AI
import { test } from '@playwright/test';
import { StudentRegistrationPage } from '../page-objects/StudentRegistrationPage';

test('Scenario-01: submit a complete valid student profile', async ({ page }) => {
  const registrationPage = new StudentRegistrationPage(page);

  await registrationPage.navigate();
  await registrationPage.enterPersonalDetails(
    'Alex',
    'Morgan',
    'alex.morgan@example.com',
    '9876543210',
    '123 Main Street, Bengaluru',
  );
  await registrationPage.selectGender('Male');
  await registrationPage.selectProgrammingLanguages(['TypeScript']);
  await registrationPage.enterDateOfBirth('1995-06-15');
  await registrationPage.selectLocation('India', 'Karnataka', 'Bengaluru');
  await registrationPage.submit();
  await registrationPage.verifyConfirmation({
    'Student Name': 'Alex Morgan',
    'Student Email': 'alex.morgan@example.com',
    'Gender': 'Male',
    'Mobile': '9876543210',
    'Date of Birth': '15 June, 1995',
    Address: '123 Main Street, Bengaluru',
    'Programming Language': 'TypeScript',
    Country: 'India',
    'State / Province': 'Karnataka',
    'City / County': 'Bengaluru',
  });
});
