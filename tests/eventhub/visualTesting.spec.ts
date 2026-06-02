import { test, expect } from '@playwright/test'

test('Visual Testing', async({page}) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    const loginSection = page.locator('div[class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"]');
    expect(await loginSection.screenshot()).toMatchSnapshot('login.png', {maxDiffPixelRatio: 0.04})
})