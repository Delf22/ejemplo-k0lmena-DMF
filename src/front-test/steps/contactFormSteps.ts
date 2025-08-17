import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ContactFormLocators } from '../locators/contactFormLocators';

Given('the user navigates to the contact page', async function () {
  await this.page.goto('https://guardamosmas.com/contacto');
  await this.page.waitForLoadState('networkidle');
  await this.page.waitForSelector(ContactFormLocators.fullNameInput, { timeout: 30000 });
});

When('the user fills all required fields with valid data', async function () {
  await this.page.fill(ContactFormLocators.fullNameInput, 'Delfi Test');
  await this.page.fill(ContactFormLocators.emailInput, 'd.test@example.com');
  await this.page.fill(ContactFormLocators.messageTextarea, 'Hello, I am interested in your product.');
});

When('the user fills all required fields except {string}', async function (missingField: string) {
  if (missingField !== 'name') {
    await this.page.fill(ContactFormLocators.fullNameInput, 'Delfi Test');
  }
  if (missingField !== 'email') {
    await this.page.fill(ContactFormLocators.emailInput, 'd.test@example.com');
  }
  if (missingField !== 'message') {
    await this.page.fill(ContactFormLocators.messageTextarea, 'Hello, please send me more info.');
  }
});

When('the user fills all required fields with an invalid email', async function () {
  await this.page.fill(ContactFormLocators.fullNameInput, 'Underc0de Test');
  await this.page.fill(ContactFormLocators.emailInput, 'invalid-email');
  await this.page.fill(ContactFormLocators.messageTextarea, 'Interested in your storage units.');
});

When('the user selects a reason for contact', async function () {
  const radioButtons = this.page.locator(ContactFormLocators.radioReasonOption);
  await radioButtons.first().waitFor({ state: 'attached' });
  await radioButtons.first().click({ force: true });
});

When('the user clicks the terms and conditions checkbox', async function () {
  const checkbox = this.page.locator(ContactFormLocators.termsCheckbox);
  if (await checkbox.isVisible()) {
    await checkbox.check();
  }
});

When('the user submits the form', async function () {
  await this.page.click(ContactFormLocators.submitButton);
});

When('the user submits the form without filling any fields', async function () {
  await this.page.click(ContactFormLocators.submitButton);
});

Then('the user should see a success message', async function () {
  const successMessage = this.page.getByText('Gracias por su consulta', { exact: false });
  await expect(successMessage).toBeVisible({ timeout: 15000 });
});

Then('the user should see an error message for the {string} field', async function (field: string) {
  let errorLocator;
  switch (field) {
    case 'email':
      errorLocator = ContactFormLocators.emailError;
      break;
    case 'name':
      errorLocator = ContactFormLocators.nameError;
      break;
    case 'message':
      errorLocator = ContactFormLocators.messageError;
      break;
    default:
      throw new Error(`No error locator defined for field: ${field}`);
  }

  const errorElement = await this.page.waitForSelector(errorLocator, { timeout: 10000 });
  expect(await errorElement.isVisible()).toBeTruthy();
});
