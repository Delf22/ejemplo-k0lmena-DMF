import { Page } from '@playwright/test';
import { ContactFormLocators } from '../locators/contactFormLocators';

export async function fillContactForm(
  page: Page,
  skipField: string = '',
  overrideEmail: string = '',
  acceptTerms: boolean = true
) {
  const data: Record<string, string> = {
    name: 'Test User',
    email: overrideEmail || 'user@example.com',
    phone: '3415555555',
    message: 'Testing contact form message',
  };

  if (skipField !== 'name') await page.fill(ContactFormLocators.name, data.name);
  if (skipField !== 'email') await page.fill(ContactFormLocators.email, data.email);
  if (skipField !== 'phone') await page.fill(ContactFormLocators.phone, data.phone);
  if (skipField !== 'message') await page.fill(ContactFormLocators.message, data.message);

  if (acceptTerms && skipField !== 'terms') {
    const isChecked = await page.isChecked(ContactFormLocators.acceptTerms);
    if (!isChecked) await page.click(ContactFormLocators.acceptTerms);
  }
}