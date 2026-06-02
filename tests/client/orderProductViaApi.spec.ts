//Perform login and order creation via API
//Inject token to local storage of page during test
//Assert OrderId in OrderHistory page
import { test, expect, request } from '@playwright/test';

let loginToken: string;
let orderId: string;

const LOGIN_REQUEST_URL = "https://rahulshettyacademy.com/api/ecom/auth/login";
const ORDER_CREATE_REQUEST_URL = "https://rahulshettyacademy.com/api/ecom/order/create-order";
const BASE_URL = "https://rahulshettyacademy.com/client/#/auth/login";

const userPayload = { userEmail: "aryas@test.com", userPassword: "Aryas@123" }
const orderPayload = { orders: [{ country: "Angola", productOrderedId: "6960ea76c941646b7a8b3dd5" }] }

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post(LOGIN_REQUEST_URL, { data: userPayload })
    await expect(loginResponse.ok()).toBeTruthy()
    const loginResponseJson = await loginResponse.json();
    loginToken = loginResponseJson.token;

    const orderCreationResponse = await apiContext.post(ORDER_CREATE_REQUEST_URL, {
        data: orderPayload,
        headers: { 'authorization': loginToken, 'content-type': 'application/json' }
    })
    await expect(orderCreationResponse.ok()).toBeTruthy()
    const orderCreationResponseJson = await orderCreationResponse.json()
    orderId = orderCreationResponseJson.orders[0];
})

test('@Api Check whether created orderid is visible in history page', async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, loginToken);
    await page.goto(BASE_URL);

    await expect(page).toHaveURL(/dashboard\/dash/);

    //Navigate to Orders History
    await expect(page.locator('section[id="products"]')).toBeVisible()  //Ensure that products are loaded
    page.getByText('ORDERS').click()

    //Assert navigation to order history page and verify that the order number is visible in order history
    await expect(page).toHaveURL(/dashboard\/myorders/);
    await expect(page.getByText(orderId)).toBeVisible();   
});