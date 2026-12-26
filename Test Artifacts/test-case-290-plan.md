# Test Case 290 - Required First Name and Last Name Validation Plan

## Live DOM verification

The publicly accessible form was explored with `playwright-cli` and locally saved YAML snapshots.

- Initial: `tc290-both-empty.yaml`
- First Name entered / Last Name empty: `tc290-first-only.yaml`
- Last Name entered / First Name empty: `tc290-last-only.yaml`

Verified live inline messages:

- `First Name is a required field`
- `Last Name is a required field`

The messages appear beside/under their corresponding fields after Submit when that name field is empty. Submission is blocked and the success confirmation dialog is not displayed.

Live setup used for exploration:

- Gender: Male
- Programming Language: Java

## Core workflow

1. Navigate to `https://ui.rexjones2.com/practice-form`.
2. Leave First Name and Last Name empty, select Male and Java, and submit.
3. Verify both exact inline messages are visible and submission is blocked.
4. Reload or reset the form, select Male and Java, enter a valid First Name, leave Last Name empty, and submit.
5. Verify only `Last Name is a required field` is visible.
6. Reload or reset the form, select Male and Java, enter a valid Last Name, leave First Name empty, and submit.
7. Verify only `First Name is a required field` is visible.

## Validation gaps

- First Name and Last Name are marked required in the UI, but live inputs do not expose an HTML `required` attribute observed during prior DOM inspection.
- Exact text, capitalization, and localization rules are not documented.
- There is no specified minimum/maximum name length.
- Whitespace-only values are not defined: should whitespace trim to empty?
- Special characters, digits, Unicode names, apostrophes, hyphens, and international scripts are not specified.
- Boundary behavior for very long values is undefined.
- Error association/accessibility (`aria-describedby`, `aria-invalid`, focus management) is not documented.
- Error persistence/clearing behavior after correcting a field is not defined.
- It is unclear whether spaces should be normalized before required validation.

## Additional negative edge cases

- Both names whitespace-only.
- First Name whitespace-only and valid Last Name.
- Valid First Name and whitespace-only Last Name.
- Leading/trailing spaces.
- One-character names.
- Overlong names.
- Digits-only names.
- Special-character-only names.
- Unicode/international names.
- Apostrophe/hyphen names.
- Paste or autofill of empty/whitespace values.
- Correct only one field and confirm the remaining error disappears/persists according to the approved UX.
