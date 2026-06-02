import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "playwright/test";
import data from '../../utils/clientSiteSingleData.json'

Given("a login to ecommerce application with {string} and {string}", { timeout: 10 * 1000 }, async function (username, password) {
    const loginPage = this.pageManager.getLoginPage();
    await loginPage.goToSite();
    await loginPage.loginToSite(username, password);
    await loginPage.verifyLoginSuccessful();
});

When('Add {string} to cart', async function (productName) {
    const dashboardPage = this.pageManager.getDashboardPage()
    await dashboardPage.addToCartButton(productName).click();
    await dashboardPage.cartButton.click();
    await dashboardPage.verifyCartPageNavigation()
});

Then('Verify {string} is displayed in the cart', async function (productName) {
    this.cartPage = this.pageManager.getCartPage()
    await this.cartPage.verifyCartHasProduct(productName)
    await this.cartPage.getProductBuyNow(productName).click();
});

When('Enter valid details, verify {string} is visible in checkkout page and place the order', { timeout: 10 * 1000 }, async function (username) {
    await this.cartPage.verifyCheckoutPageNavigation()
    this.checkoutPage = this.pageManager.getCheckoutPage()
    await this.checkoutPage.waitForPaymentInfo()
    await this.checkoutPage.verifyCreditCardPrePopulatedValue(data.creditCardNumber)
    await this.checkoutPage.verifyEmailIdInShippingInfo(username)
    await this.checkoutPage.cvvField.fill(data.cvv);
    await this.checkoutPage.nameOnCardField.fill(data.name);
    await this.checkoutPage.coupon.fill(data.couponValue);
    await this.checkoutPage.applyButton.click()
    await this.checkoutPage.verifyCouponApplied()
    await this.checkoutPage.country.pressSequentially(data.countryName.substring(0, 3), { delay: 150 });
    await this.checkoutPage.countryDropdown.first().waitFor();
    await this.checkoutPage.pickCountryFromDropDown(data.countryName)
    await this.checkoutPage.placeOrderButton.click();
});

Then('Verify order is present in the order history page', async function () {
    await this.checkoutPage.verifyThankyouPageNavigation()
    await this.checkoutPage.verifyOrderIdVisibleInOrderHistory()
});

Given("a login to loginpagePractise application with {string} and {string}", { timeout: 10 * 1000 }, async function (username, password) {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#signInBtn').click();
});

Then('Verify Invalid Login message is shown', async function () {
    const alertMessage = await this.page.locator("[style*='block']").textContent();
    expect(alertMessage).toContain('Incorrect username/password.');
});