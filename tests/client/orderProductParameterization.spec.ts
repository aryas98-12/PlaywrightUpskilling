import { test } from '@playwright/test'
import { PageManager } from '../../pages/client/clientSitePageManager'
import dataSet from '../../utils/clientSiteMultipleData.json'
import { customtest } from '../../utils/test-base';

test.describe.configure({mode: 'serial'})
//Parameterization in running tests with different data sets
for (const data of dataSet) {
   test(`Purchase ${data.productName}`, async ({ page }) => {
      const pageManager = new PageManager(page)
      const loginPage = pageManager.getLoginPage()
      await loginPage.goToSite()
      await loginPage.loginToSite(data.emailId, data.password)
      await loginPage.verifyLoginSuccessful()

      const dashboardPage = pageManager.getDashboardPage()
      //await dashboardPage.goToSite()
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
   })
}

//Pass test data as fixture by extend test annotation behavior
customtest('Add product to cart', async ({ page, data }) => {
   const pageManager = new PageManager(page)
   const loginPage = pageManager.getLoginPage()
   await loginPage.goToSite()
   await loginPage.loginToSite(data.emailId, data.password)
   await loginPage.verifyLoginSuccessful()

   const dashboardPage = pageManager.getDashboardPage()
   await dashboardPage.addToCartButton(data.productName).click();
   await dashboardPage.cartButton.click();
   await dashboardPage.verifyCartPageNavigation()
})
