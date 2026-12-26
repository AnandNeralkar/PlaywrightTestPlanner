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

## Test suite

- Approved plan: [specs/student-registration-plan.md](specs/student-registration-plan.md)
- Generated suite: [tests/student-registration.spec.ts](tests/student-registration.spec.ts)
- Configured browsers: Chromium, Firefox, and WebKit

The suite implements:

- `TC-01`: Happy-path registration with all fields populated
- `TC-02`: Required fields only
- `TC-03`: Required-field validation
- `TC-04`: Mobile, email, and date constraints
- `TC-05`: Cascading country/state/city dropdowns
- `TC-06`: Multiple programming languages and date picker

## Run tests

Run the student registration suite in headless mode:

```powershell
npx.cmd playwright test tests/student-registration.spec.ts
```

Run in headed mode:

```powershell
npx.cmd playwright test tests/student-registration.spec.ts --headed
```

Run in one browser:

```powershell
npx.cmd playwright test tests/student-registration.spec.ts --project=chromium
npx.cmd playwright test tests/student-registration.spec.ts --project=firefox
npx.cmd playwright test tests/student-registration.spec.ts --project=webkit
```

Open the HTML report:

```powershell
npx.cmd playwright show-report
```

On Windows, `npx.cmd` is used because PowerShell may block `npx.ps1` under the machine execution policy.

## Live application notes

- The suite uses resilient role/test-id/CSS locators.
- The submit button is located by its accessible role/name (`Submit`) because `#button-20` is not consistently present.
- The mobile field has `maxlength="10"` and the suite verifies that overlong input is truncated.
- The live email field is currently a text input without HTML email validation; TC-04 records the current field behavior rather than assuming stronger browser validation.
- Dropdown option sets can vary or update asynchronously, so TC-05 uses explicit waits and assertions where needed.
- Confirmation values are verified from the dialog table where the application renders them.

## MCP and tooling

No new MCP package is required for the local test suite. Existing Playwright MCP/Playwright Test MCP integrations are optional tools for live inspection and test generation/healing; they are not project dependencies.

When updating this project:

1. Update the approved plan in [specs/student-registration-plan.md](specs/student-registration-plan.md) first.
2. Update [tests/student-registration.spec.ts](tests/student-registration.spec.ts) to match current application behavior.
3. Verify in all configured browsers.
4. Record significant locator, application behavior, login, or command changes in this README.
