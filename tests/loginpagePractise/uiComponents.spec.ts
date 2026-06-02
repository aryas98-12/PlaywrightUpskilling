import { test, expect } from '@playwright/test';

test('UI Components Test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  const username = page.getByText('Username:');
  const password = page.getByText('Password:');
  const userType = page.locator('input[type="radio"][value="user"]');
  const occupation = page.locator('select.form-control');
  const agreeCheck = page.getByRole('checkbox', { name: 'I Agree to the terms and' });
  const signInButton = page.getByRole('button', { name: 'Sign In' });

  const blinkingLinkOne = page.locator("[href*='documents-request']");
  const blinkingLinkTwo = page.locator("[href*='techsmarthire']");

  await expect(blinkingLinkOne).toHaveAttribute('class', 'blinkingText');
  await expect(blinkingLinkTwo).toHaveAttribute('class', 'blinkingText');
  
  await username.fill('rahulshettyacademy');
  await password.fill('Learning@830$3mK2');
  await userType.check();
  await expect(userType).toBeChecked();  //Assertion for User Radio Button Check
  await userType.check();
  await page.getByText('Okay').click(); // To handle the alert that appears after selecting the user type
  await occupation.selectOption('Teacher');
  expect(await agreeCheck.isChecked()).toBeFalsy(); //Asset that checkbox is not checked initially (await inside expect scenario)
  await agreeCheck.check();
  await signInButton.click();

  await page.pause(); // To pause the test and observe the result before the assertion

  await expect(page).toHaveURL(/angularpractice\/shop/); 
});