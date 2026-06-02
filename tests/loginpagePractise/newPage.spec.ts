import { test, expect } from '@playwright/test';

test('Navigation Test using Browser Fixture', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  const documentRequestsLink = page.locator("[href*='documents-request']");

  const [documentsRequestPage] = await Promise.all([
    context.waitForEvent('page'),
    documentRequestsLink.click()
  ]);

  const textInRed = await documentsRequestPage.locator("p[class='im-para red']").textContent();
  const arrayText = textInRed?.split("@");
  const domain = arrayText?.[1]?.split(" ")[0];

  const username = page.locator('#username');

  await username.fill(domain ?? ''); // Fills the username field with the extracted domain or an empty string if extraction fails
  const enteredUsername = await username.inputValue(); 
  expect(enteredUsername).toBe(domain); 
});