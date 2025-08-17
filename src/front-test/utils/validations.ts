import { Page, expect } from '@playwright/test';
import { ContactFormLocators } from '../locators/contactFormLocators';

export async function expectSuccess(page: Page) {
  const success = page.locator(ContactFormLocators.successMessage);
  await expect(success).toBeVisible({ timeout: 5000 });
  const text = await success.textContent();
  expect(text?.toLowerCase()).toContain('gracias');
}

export async function expectFieldError(page: Page, field: string) {
  const errorLocators = ContactFormLocators.errors;
  const locator = errorLocators[field.toLowerCase() as keyof typeof errorLocators];
  const error = page.locator(locator);
  await expect(error).toBeVisible({ timeout: 5000 });
}