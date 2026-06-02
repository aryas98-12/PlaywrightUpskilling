import { test, expect } from '@playwright/test';    //Refactored code after using getBy Locators and getting help from codegen 

test('Login to the angularpractice and shop Nokia phone', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');

  await page.getByRole('textbox').nth(0).fill('AryaS Test');
  await page.getByRole('textbox').nth(1).fill('aryas@test.com');
  await page.getByRole('textbox').nth(2).fill('LPassword@123');
  await page.getByLabel('Check me out if you Love IceCreams!').check();
  await page.getByLabel('Gender').selectOption('Female');
  await page.getByLabel('Employed').check();
  await page.getByRole('textbox').nth(3).fill('1990-01-01');    
  await page.getByRole('button', {name: "Submit"}).click(); 

  await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  await page.getByRole("link",{name : "Shop"}).click();

  //Shop
  await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
  await page.getByText('Checkout').click();
  await expect(page.getByText("Nokia Edge")).toBeVisible();
  await page.getByText('Checkout').click();
  await page.locator('label[for="checkbox2"]').click();
  await page.getByRole('textbox').pressSequentially('Ind', {delay: 150});
  await page.getByText('India', { exact: true }).click();
  const enteredCountry = await page.getByRole('textbox').inputValue({timeout: 5000});
  expect(enteredCountry).toEqual('India');
  await page.getByRole('button', {name: 'Purchase'}).click();
  await expect(page.getByText('Success! Thank you! Your order will be delivered in next few weeks :-).')).toBeVisible();
});