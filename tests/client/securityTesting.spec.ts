import { test, expect, request } from '@playwright/test'
import { ApiUtils } from '../../utils/ApiUtils'

const loginPayLoad = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const GET_ORDER_DETAILS_BY_ID = "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id="

const BASE_URL = "https://rahulshettyacademy.com/client";

let token: any;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayLoad);
    token = await apiUtils.GetToken();
})

test('Ensure that error message is shown on trying to view order details forbidden to user', async ({ page }) => {
    page.addInitScript(value => { window.localStorage.setItem('token', value); }, token);
    await page.goto(BASE_URL);
    await page.getByText('ORDERS').click();
    await page.route(`${GET_ORDER_DETAILS_BY_ID}*`, route => route.continue({ url: `${GET_ORDER_DETAILS_BY_ID}621661f884b053f6765465b6` }))
    await page.locator("button:has-text('View')").first().click();
    await expect(page.getByText('You are not authorize to view this order')).toBeVisible()
});


