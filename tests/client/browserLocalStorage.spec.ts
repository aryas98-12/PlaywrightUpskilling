//Login via API -> Inject token to local storage of page during test
import { test, expect, request } from '@playwright/test'

let loginToken: string;
const LOGIN_REQUEST_URL = "https://rahulshettyacademy.com/api/ecom/auth/login";
const BASE_URL = "https://rahulshettyacademy.com/client/#/auth/login";

const userPayload = { userEmail: "aryas@test.com", userPassword: "Aryas@123" }

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post(LOGIN_REQUEST_URL, { data: userPayload })
    await expect(loginResponse.ok()).toBeTruthy()
    const loginResponseJson = await loginResponse.json();
    loginToken = loginResponseJson.token;
})

test('@Api Client App Login', async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, loginToken);
    await page.goto(BASE_URL);

    await expect(page).toHaveURL(/dashboard\/dash/);

    const productTitles = page.locator(".card-body b");
    await productTitles.first().waitFor();  //To ensure that the products are loaded before we try to get their titles
    //console.log(await productTitles.allTextContents());
})