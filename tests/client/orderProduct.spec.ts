import { test } from '@playwright/test';
//import { test } from '../../fixtures/auth.fixture'
import { PageManager } from '../../pages/client/clientSitePageManager'
import data from '../../utils/clientSiteSingleData.json'

test(`Purchase ${data.productName}`, async ({ page }) => {
  const pageManager = new PageManager(page)
  const loginPage = pageManager.getLoginPage()
  await loginPage.goToSite()
  await loginPage.loginToSite(data.emailId, data.password)
  await loginPage.verifyLoginSuccessful()

  const dashboardPage = pageManager.getDashboardPage()
  await dashboardPage.addToCartButton(data.productName).click();
  await dashboardPage.cartButton.click();
  await dashboardPage.verifyCartPageNavigation()

  const cartPage = pageManager.getCartPage()
  await cartPage.verifyCartHasProduct(data.productName)
  await cartPage.getProductBuyNow(data.productName).click();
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