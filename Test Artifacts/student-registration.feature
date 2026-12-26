Feature: Student registration intake profile

  Background:
    Given the prospective student is on the student registration form

# P0

# Scenario-01
Scenario: Submit a complete valid student profile
  When the student enters first name "Alex", last name "Morgan", and email "alex.morgan@example.com"
  And the student selects gender "Male"
  And the student selects programming language "TypeScript"
  And the student submits the completed profile
  Then a confirmation dialog titled "Thanks for submitting the form" is displayed
  And the confirmation table contains the entered name, email, gender, and programming language

# Scenario-02
Scenario: Submit with only the confirmed required fields
  When the student enters the fields confirmed as required
  And the student selects a required gender
  And the student selects a required programming language
  And the student submits the form
  Then the system displays the confirmation dialog

# Scenario-03
Scenario: Prevent submit when required fields are empty
  When the student submits the form without required values
  Then submission is prevented
  And required-field validation is displayed for each omitted required field
  And the confirmation dialog is not displayed

# P1

# Scenario-04
Scenario: Capture first name, last name, and email
  When the student enters first name "Alex", last name "Morgan", and email "alex.morgan@example.com"
  And the student submits a profile with all confirmed required fields
  Then the confirmation table contains "Alex Morgan" and "alex.morgan@example.com"

# Scenario-05
Scenario: Select a preferred programming language
  When the student selects "TypeScript" as a programming language
  And the student submits a profile with all confirmed required fields
  Then the confirmation table contains "TypeScript"

# Scenario-06
Scenario: Verify mobile length constraint
  When the student enters more than 10 mobile digits
  Then the mobile field contains no more than 10 digits

# Scenario-07
Scenario: Validate email behavior
  When the student enters an invalid email format
  And the student submits the form
  Then submission behavior follows the approved email validation rule

# Scenario-08
Scenario: Cascade country, state, and city
  When the student selects country "India"
  Then state and province options populate
  When the student selects state "Karnataka"
  Then city and county options populate
  When the student selects city "Bengaluru"
  Then the cascading location selection is complete

# Scenario-09
Scenario: Select a date of birth
  When the student selects a valid approved date of birth
  And the student submits a profile with all confirmed required fields
  Then the confirmation table contains the selected date of birth

# Scenario-10
Scenario: Submit with incomplete cascading location
  When the student selects a country but leaves required state or city empty
  And the student submits the form
  Then submission behavior follows the approved cascading-location rule

# P2

# Scenario-11
Scenario: Reject future or out-of-policy dates of birth
  When the student selects a future or otherwise disallowed date of birth
  Then the system applies the approved date-of-birth boundary rule

# Scenario-12
Scenario: Handle mobile numeric and format edge cases
  When the student enters short, long, non-numeric, whitespace, or pasted mobile values
  Then mobile input and validation follow the approved mobile rule

# Scenario-13
Scenario: Select multiple programming languages
  When the student selects more than one programming language
  Then the system follows the approved single-or-multiple language rule

# Scenario-14
Scenario: Change country after location selections
  Given the prospective student selected a state and city
  When the student changes the country
  Then stale state and city selections are cleared or otherwise follow the approved reset rule

# Scenario-15
Scenario: Handle a country without observed child locations
  When the student selects "Canada"
  Then state and city controls follow the approved behavior for countries without child locations

# Scenario-16
Scenario: Close the confirmation dialog
  Given a successful student registration confirmation is displayed
  When the student closes the confirmation dialog
  Then the approved post-confirmation behavior occurs
