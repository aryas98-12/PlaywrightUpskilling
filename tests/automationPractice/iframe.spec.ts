import { test, expect } from '@playwright/test';

test('Handling web dialogs, frames, and event listeners with Playwright', async ({ page }) => {

    //Element Visible/Hidden state
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    const textBox = await page.getByPlaceholder('Hide/Show Example');
    await expect(textBox).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(textBox).toBeHidden();
    await page.locator('#show-textbox').click()
    await expect(textBox).toBeVisible();

    //Handling Web Dialogs
    //page.on('dialog', dialog => dialog.accept())  //used when you want to listen for an event continuously throughout the test.
    page.once('dialog', dialog => dialog.accept())  //used to catch once
    await page.locator('#alertbtn').click();

    page.once('dialog', dialog => dialog.dismiss())
    await page.locator('#confirmbtn').click();

    //Mouse Hover
    await page.locator('#mousehover').hover();

    //iFrames
    const framePage = await page.frameLocator('#courses-iframe');
    framePage.locator('li a[href*="courses"]:visible').click()
    const browseProductsText = await framePage.locator('h2[class="BrowseProductsTitle text-2xl font-semibold self-start row-auto col-span-full mb-4"]')
        .innerText();
    await expect(browseProductsText).toBe('Browse products');
    const productSearch = framePage.locator('#heap_product-search')
    await productSearch.fill('Playwright')
    const courses = await framePage.locator('h2[class="tracking-tight ProductTitle text-xl font-semibold line-clamp-2"]').
        filter({ hasText: "Playwright JS/TS Automation Testing from Scratch" })
    await expect(courses).toHaveCount(1, { timeout: 10000 });
});


