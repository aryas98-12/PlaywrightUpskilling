//Perform login via API using helper -> Inject token to local storage of page during test
import { test, expect, request } from '@playwright/test'
import { ApiUtils } from '../../utils/ApiUtils'

const loginPayLoad = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const responseWithNoOrders = { data: [], message: "No Orders" };

const GET_CUSTOMER_ORDERS = "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*";
const BASE_URL = "https://rahulshettyacademy.com/client";

let token: any;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const apiUtils = new ApiUtils(apiContext, loginPayLoad);
  token = await apiUtils.GetToken();
})

//create order is success
test('@Api Intercept Orders Response to mimic no orders scenario', async ({ page }) => {
  page.addInitScript(value => { window.localStorage.setItem('token', value); }, token);
  await page.goto(BASE_URL);
  await page.route(GET_CUSTOMER_ORDERS, async route => {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(responseWithNoOrders);
      route.fulfill({ response, body });
    });

  await page.getByText('ORDERS').click();
  await page.waitForResponse(GET_CUSTOMER_ORDERS)
  await expect(page.getByText(' You have No Orders to show at this time.')).toBeVisible()
  await expect(page.getByText(' Please Visit Back Us ')).toBeVisible()
});