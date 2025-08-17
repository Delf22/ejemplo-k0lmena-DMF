@smoke
Feature: Contact Form Functionality

  Scenario: Successful submission with all valid inputs
    Given the user navigates to the contact page
    When the user fills all required fields with valid data
    And the user selects a reason for contact
    And the user clicks the terms and conditions checkbox
    And the user submits the form
    Then the user should see a success message

  Scenario Outline: Missing required field <field>
    Given the user navigates to the contact page
    When the user fills all required fields except "<field>"
    And the user selects a reason for contact
    And the user clicks the terms and conditions checkbox
    And the user submits the form
    Then the user should see an error message for the "<field>" field

    Examples:
      | field   |
      | name    |
      | email   |
      | message |

  Scenario: Submission with invalid email
    Given the user navigates to the contact page
    When the user fills all required fields with an invalid email
    And the user selects a reason for contact
    And the user clicks the terms and conditions checkbox
    And the user submits the form
    Then the user should see an error message for the "email" field

  Scenario: Submission with invalid formatted email
    Given the user navigates to the contact page
    When the user fills all required fields with an invalid email
    And the user selects a reason for contact
    And the user clicks the terms and conditions checkbox
    And the user submits the form
    Then the user should see an error message for the "email" field

  Scenario: Submission with all fields empty
    Given the user navigates to the contact page
    When the user submits the form without filling any fields
    Then the user should see an error message for the "name" field
    And the user should see an error message for the "email" field
    And the user should see an error message for the "message" field
