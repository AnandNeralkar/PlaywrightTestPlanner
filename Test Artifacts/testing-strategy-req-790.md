# Requirement 790 Testing Strategy

## 1. Requirements vs. Live DOM Comparison

Baseline requirement: the system must allow prospective students to fill out the registration form and submit their intake profile.

| Live field / behavior | Resilient live locator(s) | Live/observed behavior | Requirement 790 mapping |
|---|---|---|---|
| First name | `#first_name`; textbox named `First name` | Required indicator `*`; no HTML `required` attribute observed | Acceptance Criterion 1 (capture first name); requiredness is broader than baseline |
| Last name | `#last_name`; textbox named `Last name` | Required indicator `*`; no HTML `required` attribute observed | Acceptance Criterion 1 (capture last name); requiredness is broader than baseline |
| Email | `#email`; textbox named `Email` | Text input, no HTML email constraint observed; no required `*` indicator | Acceptance Criterion 1 (capture email) |
| Gender | `page.getByTestId('male'/'female'/'other')`; radios named Male/Female/Other | Required indicator `*` | Not stated explicitly in baseline |
| Mobile (10 Digits) | `#mobile`; textbox named `Mobile(10 Digits)` | `maxlength="10"`; text input rather than numeric input | Not stated in baseline |
| Date of birth | `.react-datepicker__input-container input`; textbox under Date of birth | React date picker input; no `min`/`max` attributes observed | Not stated in baseline |
| Current address | `#current_address`; textbox named `Current Address` | Textarea control | Not stated in baseline |
| Programming language | `#Java`, `#Python`, `#JavaScript`, `#TypeScript`, `#C#`; checkboxes named accordingly | Required indicator `*`; multiple checkboxes can be selected | Acceptance Criterion 2 |
| Country | `select.country`; combobox under Country | Options: Select Country, India, Canada, USA | Not stated in baseline |
| State / Province | `select.state`; combobox under State / Province | Populates based on country; India and USA have lists; Canada has no observed child states | Not stated in baseline |
| City / County | `select.city`; combobox under City / County | Populates after a state is selected; India/Karnataka provides Bengaluru and other cities | Not stated in baseline |
| Submit | `getByRole('button', { name: 'Submit' })` | Executes submission; supplied `#button-20` is not consistently exposed by the live DOM | Acceptance Criterion 3 |
| Confirmation | `getByRole('dialog', { name: 'Thanks for submitting the form' })`; confirmation table | Displays submitted student data in label/value table rows | Not stated explicitly in baseline; is observable success business behavior |

### Live DOM summary

The live form contains 10+ fields beyond the three baseline acceptance statements. It includes required-looking indicators for first name, last name, gender, and programming language, but the email requiredness/status is not aligned with the baseline emphasis on capturing email.

### Representative field value/constraint observations

- Mobile: `maxlength="10"` truncates overlong input; no numeric-only/pattern rule or HTML numeric constraint was observed.
- Email: live input is `type="text"` and accepts invalid text at the DOM level; no email format rule was observed in this crawl.
- Date of birth: no `min` or `max`; future dates are not bounded by the inspected DOM attributes.
- Country: India, Canada, and USA.
- India/Karnataka: city options include Bengaluru.
- Canada: no state options beyond the placeholder were observed during the crawl.
- USA: state options were observed, but no city options were observed in the tested country-only state.

## 2. Explicit Requirement Gaps & Missing Business Logic

1. **Baseline is underspecified:** the three acceptance criteria do not define which fields are required, optional, or conditionally required.
2. **Email contradiction/ambiguity:** AC 1 says the system must capture email, but email has no required `*`; first name and last name do. Gender and programming language have required `*` indicators even though baseline only mentions first/last/email capture and preferred language.
3. **First/last requiredness:** UI indicates required fields, but no HTML `required` attribute was observed. Inline and native validation ownership is unclear.
4. **Mobile rules:** `maxlength="10"` exists, but numeric-only enforcement, exact 10-digit requirements, international formats, whitespace, leading zeros, and copy/paste behavior are undefined.
5. **Email rules:** no HTML email input/type or pattern was observed. The Product Owner must define format validation, trim/normalization, uniqueness, disposable-domain policy, and success behavior for invalid values.
6. **Date of birth:** no bounds; future, very old, and impossible dates are undefined. State age eligibility/minimum/maximum rules are unknown.
7. **Cascading locations:** the rules for country-to-state and state-to-city are undefined. Canada has no observed states; behavior for incomplete country/state/city combinations is undefined.
8. **Programming language:** “preferred” may imply one selection, while the live UI allows checkboxes/multiple selections. Confirmation formatting and preferred-versus-multiple semantics are undefined.
9. **Submission completeness:** required-field-only submission, partial location selection, and submit with invalid/optional fields are not defined.
10. **Confirmation:** dialog title/table is observable, but baseline has no success criteria for close behavior, persistence, downloadable/emailed receipt, or access to submitted data.
11. **Error experience:** exact inline messages, accessibility associations, focus behavior, field-level versus summary errors, and submit prevention are unspecified.
12. **Data privacy/security:** intake profile fields are not classified, and no consent, retention, or PII handling requirements are stated.

## 3. Clarifying Questions for the Product Team

1. Are first name, last name, email, gender, mobile, DOB, address, programming language, and location fields required or optional; if conditional, what are the conditions?
2. Why is email in AC 1 but not visually marked required, while gender and programming language are marked required?
3. Should preferred programming language be single-select or multi-select; and how should multiple values appear in the confirmation?
4. What exact mobile format/rules apply: exactly 10 digits, numeric only, country-code support, or international format?
5. What email syntax and normalization rules apply, and should invalid email prevent submission?
6. What are acceptable DOB bounds (age range, future-date policy, lower/upper bounds)?
7. What are the canonical Country/State/City mappings and which countries/states/cities are supported?
8. What should happen for Canada or another country with no listed states/cities: disable, hide, or allow free text?
9. Is state/city mandatory whenever a country is selected, and may a country be submitted alone?
10. What exact inline and summary validation messages should be displayed, and where should focus move after submit?
11. What is the confirmation contract: all entered values, selected subset, persistence, close/reset behavior, or redirect?
12. Are duplicate emails, consent, and data retention in scope for this story?

## 4. Prioritized Regression Test Coverage

### P0 - critical paths

- Submit a complete valid profile and verify the confirmation title/table.
- Submit with required fields only if that is confirmed as the business rule.
- Prevent submission and show required-field errors when required fields are omitted.
- Verify submit operation is reachable and executable.
- Verify language and gender required-selection behavior.

### P1 - functional/validation

- Validate first name, last name, and email capture/format.
- Validate programming-language selection (single or multiple based on approved semantics).
- Verify mobile exact length and numeric behavior.
- Verify email invalid/empty behavior.
- Verify cascading Country/State/City selection and incomplete-location prevention.
- Verify date picker selection and confirmation.
- Verify confirmation table values match submitted fields.

### P2 - edge cases/UI boundaries

- Future/past DOB boundaries and impossible dates.
- Mobile short/long/non-numeric/paste/whitespace cases.
- Multiple languages and confirmation formatting.
- Country without child states/cities (Canada).
- Change country after selecting state/city and verify stale values reset.
- Keyboard/accessibility behavior and responsive UI.
- Dialog close/reset behavior and repeated submission.
- Very long names/address/email and special characters.
