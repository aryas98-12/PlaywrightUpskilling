//Login via UI -> Save the storage state -> add this to new browser context 
//-> Use this browser context for remaining testcases in file
import { test, expect, BrowserContext } from '@playwright/test'
import data from '../../utils/clientSiteSingleData.json'
import { PageManager } from '../../pages/client/clientSitePageManager'

let webContext: BrowserContext;

test.beforeAll(async ({ browser }) => {
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    const pageManager = new PageManager(page)
    const loginPage = pageManager.getLoginPage()
    await loginPage.loginToTheSiteSuccessfully(data.emailId, data.password)
    await browserContext.storageState({ path: 'state.json' })
    webContext = await browser.newContext({ storageState: 'state.json' })
})

test('Place Order', async () => {
    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    await expect(page).toHaveURL(/dashboard\/dash/);   //Ensure user is navigated to logged in state

    const pageManager = new PageManager(page)
    const dashboardPage = pageManager.getDashboardPage()
    await dashboardPage.addToCartButton(data.productName).click();
    await dashboardPage.cartButton.click();
    await dashboardPage.verifyCartPageNavigation()

    const cartPage = pageManager.getCartPage()
    await cartPage.verifyCartHasProduct(data.productName)
    cartPage.getProductBuyNow(data.productName).click();
    await cartPage.verifyCheckoutPageNavigation()

    const checkoutPage = pageManager.getCheckoutPage()
    await checkoutPage.waitForPaymentInfo()
    await checkoutPage.verifyCreditCardPrePopulatedValue(data.creditCardNumber)
    await checkoutPage.verifyEmailIdInShippingInfo(data.emailId)
    await checkoutPage.cvvField.fill(data.cvv);
    await checkoutPage.nameOnCardField.fill(data.name);
    await checkoutPage.coupon.fill(data.couponValue);
    await checkoutPage.applyButton.click()
    await checkoutPage.verifyCouponApplied()
    await checkoutPage.country.pressSequentially(data.countryName.substring(0, 3), { delay: 150 });
    await checkoutPage.countryDropdown.first().waitFor();
    await checkoutPage.pickCountryFromDropDown(data.countryName)
    await checkoutPage.placeOrderButton.click();
    await checkoutPage.verifyThankyouPageNavigation()
    await checkoutPage.verifyOrderIdVisibleInOrderHistory()
});
