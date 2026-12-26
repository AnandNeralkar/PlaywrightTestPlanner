// Created By AI
import { test } from '@playwright/test';
import { StudentRegistrationPage } from '../page-objects/StudentRegistrationPage';

test('TC290: both required name fields empty', async ({ page }) => {
  const registrationPage = new StudentRegistrationPage(page);
  await registrationPage.navigate();
  await registrationPage.clearNameFields();
  await registrationPage.selectGender('Male');
  await registrationPage.selectProgrammingLanguages(['Java']);
  await registrationPage.submit();
  await registrationPage.verifyNameRequiredErrors(true, true);
  await registrationPage.verifySubmissionBlocked();
});

test('TC290: only Last Name required when First Name is valid', async ({ page }) => {
  const registrationPage = new StudentRegistrationPage(page);
  await registrationPage.navigate();
  await registrationPage.enterFirstName('Alex');
  await registrationPage.enterLastName('');
  await registrationPage.selectGender('Male');
  await registrationPage.selectProgrammingLanguages(['Java']);
  await registrationPage.submit();
  await registrationPage.verifyNameRequiredErrors(false, true);
  await registrationPage.verifySubmissionBlocked();
});

test('TC290: only First Name required when Last Name is valid', async ({ page }) => {
  const registrationPage = new StudentRegistrationPage(page);
  await registrationPage.navigate();
  await registrationPage.enterFirstName('');
  await registrationPage.enterLastName('Morgan');
  await registrationPage.selectGender('Male');
  await registrationPage.selectProgrammingLanguages(['Java']);
  await registrationPage.submit();
  await registrationPage.verifyNameRequiredErrors(true, false);
  await registrationPage.verifySubmissionBlocked();
});
