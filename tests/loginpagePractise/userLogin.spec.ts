import { test, expect } from '@playwright/test';

test('Login using Valid Credentials', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  const username = page.locator('#username');
  const password = page.locator('#password');
  const signInButton = page.locator('#signInBtn');
  
  await username.fill('rahulshettyacademy');
  await password.fill('Learning@830$3mK2');
  await signInButton.click();

  await expect(page).toHaveURL(/angularpractice\/shop/);
});

test('Login using Invalid Credentials', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  const username = page.locator('#username');
  const password = page.locator('#password');
  const signInButton = page.locator('#signInBtn');
  
  await username.fill('rahulshettyacademy');
  await password.fill('Learning');
  await signInButton.click();

  const alertMessage = await page.locator("[style*='block']").textContent();
  await expect(alertMessage).toContain('Incorrect username/password.');
});

test('Relogin successfully after error message', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  const username = page.locator('#username');
  const password = page.locator('#password');
  const signInButton = page.locator('#signInBtn');
  
  await username.fill('rahulshettyacademy');
  await password.fill('Learning');
  await signInButton.click();

  const alertMessage = await page.locator("[style*='block']").textContent();
  await expect(alertMessage).toContain('Incorrect username/password.');

  await password.clear();
  await password.fill('Learning@830$3mK2');
  await signInButton.click();

  await expect(page).toHaveURL(/angularpractice\/shop/);
});

