//Perform login via API using helper -> Create product via API using Helper and return to test
//Inject token to local storage of page during test -> Assert OrderId in OrderHistory page
import { test, expect, request } from '@playwright/test';
import { ApiUtils } from '../../utils/ApiUtils';

const BASE_URL = "https://rahulshettyacademy.com/client/#/auth/login";

const userPayload = { userEmail: "aryas@test.com", userPassword: "Aryas@123" }
const orderPayload = { orders: [{ country: "Angola", productOrderedId: "6960ea76c941646b7a8b3dd5" }] }

test('Check whether created orderid is visible in history page', async ({ page }) => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, userPayload);
    var response = await apiUtils.CreateOrder(orderPayload);
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto(BASE_URL);

    await expect(page).toHaveURL(/dashboard\/dash/);

    //Navigate to Orders History
    await expect(page.locator('section[id="products"]')).toBeVisible()  //Ensure that products are loaded
    page.getByText('ORDERS').click()

    //Assert navigation to order history page and verify that the order number is visible in order history
    await expect(page).toHaveURL(/dashboard\/myorders/);
    await expect(page.getByText(response.orderId)).toBeVisible();   
});