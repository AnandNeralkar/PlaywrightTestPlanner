# Student Registration Test Plan

#### Last explored/updated: 2026-12-26 09:11 IST

---

### TC-01: Happy Path — Full valid registration with all fields populated
- Fill in: First Name, Last Name, Gender, Mobile (10 digits), Email, Date of Birth, Current Address
- Select at least one Programming Language checkbox
- Select Country, State/Province, and City/County
- Click **Submit**
- **Expectation:** Confirmation dialog titled _"Thanks for submitting the form"_ with a table showing entered data.

---

### TC-02: Required Fields Only
- Only fill the required fields: First Name, Last Name, select Gender, select at least one Programming Language
- Leave all other fields blank/default
- Submit form
- **Expectation:** Form should submit successfully as long as all required fields are filled.

---

### TC-03: Negative Validation for Required Fields
- Try to submit with any required field empty:
  - First Name
  - Last Name
  - No Gender selected
  - No Programming Language selected
- **Expectation:** Error message appears next to the relevant field(s):
  - "First Name is a required field", "Last Name is a required field", "Gender is a required field", "Programming Language is a required field"
  - Submission is prevented

---

### TC-04: Field Constraints
- **Mobile:** Enter values less than or more than 10 digits, or non-numeric.  
  **Expectation:** 10-digit enforcement (maxlength or validation error)
- **Email:** Enter blank, invalid format (e.g., notanemail).  
  **Expectation:** Validation error or prevented submission  
- **Date of Birth:** Try leaving blank, or entering edge-case values.

---

### TC-05: Cascading Dropdowns
- Select a Country ("India", "Canada", "USA") in the "Country" combo.
- Check "State/Province" options update accordingly.
- Select a State/Province — check "City/County" options update accordingly.
- Try submitting with a country picked but not state/city.
- **Expectation:**  
  - States and cities only populate after country/state is picked.
  - Form prevents submission if scenario is incomplete.

---

### TC-06: Multi-Select Checkboxes & Date Picker
- Check multiple Programming Language boxes.
- Enter/select a valid Date of Birth using the date picker.
- **Expectation:** Multiple selections are accepted and reflected in confirmation data.

---

**Notes:**
- All error messages and positive confirmations were observed to be inline (beside field or as dialog on submission).
- The confirmation dialog presents a table of the entered registration data.
