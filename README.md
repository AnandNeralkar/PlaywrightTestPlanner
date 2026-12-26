# Navine 2026 Playwright Batch

Playwright TypeScript practice project for the Rex Jones student registration application.

## Prerequisites

- Node.js and npm
- Project dependencies installed:

  ```powershell
  npm install
  ```

- Playwright browser binaries installed when needed:

  ```powershell
  npx.cmd playwright install
  ```

## Application under test

- Practice form: https://ui.rexjones2.com/practice-form
- Login page fallback: https://ui.rexjones2.com/login
- Login credentials used only as a fallback: `Success` / `Success3400`

The practice form is currently public. The suite also includes a login fallback in case authentication becomes required.

## Test suites and artifacts

- Approved plan: [specs/student-registration-plan.md](specs/student-registration-plan.md)
- Page Object: [page-objects/StudentRegistrationPage.ts](page-objects/StudentRegistrationPage.ts)
- Scenario-01 POM suite: [tests/student-registration.test.ts](tests/student-registration.test.ts)
- Test Case 290 negative name-validation suite: [tests/student-registration-tc290.test.ts](tests/student-registration-tc290.test.ts)
- Requirements/testing artifacts: [Test Artifacts/](Test%20Artifacts/)
- TC290 plan: [Test Artifacts/test-case-290-plan.md](Test%20Artifacts/test-case-290-plan.md)
- Configured browsers: Chromium, Firefox, and WebKit

The POM suites implement:

- Scenario-01: Successful submission with all required fields completed
- TC290: Required First Name and Last Name negative validation
- TC290 coverage: both names empty, only First Name supplied, and only Last Name supplied

## Run tests

Run Scenario-01:

```powershell
npx.cmd playwright test tests/student-registration.test.ts
```

Run Test Case 290:

```powershell
npx.cmd playwright test tests/student-registration-tc290.test.ts
```

Run a suite in headed mode:

```powershell
npx.cmd playwright test tests/student-registration.test.ts --headed
npx.cmd playwright test tests/student-registration-tc290.test.ts --headed
```

Run in one browser:

```powershell
npx.cmd playwright test tests/student-registration-tc290.test.ts --project=chromium
npx.cmd playwright test tests/student-registration-tc290.test.ts --project=firefox
npx.cmd playwright test tests/student-registration-tc290.test.ts --project=webkit
```

Open the HTML report:

```powershell
npx.cmd playwright show-report
```

On Windows, `npx.cmd` is used because PowerShell may block `npx.ps1` under the machine execution policy.

## Live application notes

- The suite uses resilient role/test-id/CSS locators.
- The submit button is located by its accessible role/name (`Submit`) because `#button-20` is not consistently present.
- TC290 verifies `First Name is a required field` and `Last Name is a required field`; submission is blocked by the live form.
- The mobile field has `maxlength="10"` and the suite verifies that overlong input is truncated.
- The live email field is currently a text input without HTML email validation; TC-04 records the current field behavior rather than assuming stronger browser validation.
- Dropdown option sets can vary or update asynchronously, so TC-05 uses explicit waits and assertions where needed.
- Confirmation values are verified from the dialog table where the application renders them.

## CLI exploration

The TC290 plan was explored with `playwright-cli`, and local YAML snapshots are stored in [Test Artifacts/](Test%20Artifacts/) for review:

- `tc290-both-empty.yaml`
- `tc290-first-only.yaml`
- `tc290-last-only.yaml`

CLI snapshot output is intentionally kept as local test artifacts and is excluded through `.gitignore`.

## MCP and tooling

No new MCP package is required for the local test suite. Existing Playwright MCP/Playwright Test MCP integrations are optional tools for live inspection and test generation/healing; they are not project dependencies.

When updating this project:

1. Update the approved plan or Test Artifacts plan first.
2. Update [page-objects/StudentRegistrationPage.ts](page-objects/StudentRegistrationPage.ts) for POM changes.
3. Update POM-compliant tests under [tests/](tests/) and keep raw locators out of test files.
4. Verify in all configured browsers.
5. Record significant locator, application behavior, login, or command changes in this README.
