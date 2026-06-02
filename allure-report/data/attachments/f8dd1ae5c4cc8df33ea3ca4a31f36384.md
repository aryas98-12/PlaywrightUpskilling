# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: client\orderProduct.spec.ts >> Purchase iphone 13 pro
- Location: tests\client\orderProduct.spec.ts:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('nav').getByText('Cart')
    - locator resolved to <button tabindex="0" _ngcontent-jsj-c33="" class="btn btn-custom" routerlink="/dashboard/cart">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div _ngcontent-jsj-c31="" class="ngx-spinner-overlay ng-tns-c31-1 ng-trigger ng-trigger-fadeIn ng-star-inserted ng-animating">…</div> from <ngx-spinner _nghost-jsj-c31="" _ngcontent-jsj-c34="" class="ng-tns-c31-1 ng-star-inserted">…</ngx-spinner> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div _ngcontent-jsj-c31="" class="ngx-spinner-overlay ng-tns-c31-1 ng-trigger ng-trigger-fadeIn ng-star-inserted ng-animating">…</div> from <ngx-spinner _nghost-jsj-c31="" _ngcontent-jsj-c34="" class="ng-tns-c31-1 ng-star-inserted">…</ngx-spinner> subtree intercepts pointer events
  - retrying click action
    - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div _ngcontent-jsj-c31="" class="ngx-spinner-overlay ng-tns-c31-1 ng-trigger ng-trigger-fadeIn ng-star-inserted">…</div> from <ngx-spinner _nghost-jsj-c31="" _ngcontent-jsj-c34="" class="ng-tns-c31-1 ng-star-inserted">…</ngx-spinner> subtree intercepts pointer events
  - retrying click action
    - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e5]:
      - generic [ref=e7]:
        - link "Automation Automation Practice":
          - /url: ""
          - generic [ref=e8] [cursor=pointer]:
            - heading "Automation" [level=3] [ref=e9]
            - paragraph [ref=e10]: Automation Practice
      - text: 
      - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire" [ref=e11] [cursor=pointer]:
        - /url: https://techsmarthire.com/
      - list [ref=e12]:
        - listitem [ref=e13] [cursor=pointer]:
          - button " HOME" [ref=e14]:
            - generic [ref=e15]: 
            - text: HOME
        - listitem
        - listitem [ref=e16] [cursor=pointer]:
          - button " ORDERS" [ref=e17]:
            - generic [ref=e18]: 
            - text: ORDERS
        - listitem [ref=e19] [cursor=pointer]:
          - button " Cart 1" [ref=e20]:
            - generic [ref=e21]: 
            - text: Cart
            - generic [ref=e22]: "1"
        - listitem [ref=e23] [cursor=pointer]:
          - button "Sign Out" [ref=e24]:
            - generic [ref=e25]: 
            - text: Sign Out
    - text:    
    - generic [ref=e26]:
      - paragraph [ref=e27]: Home | Search
      - heading "Filters" [level=4] [ref=e29]
      - generic [ref=e30]:
        - textbox "search" [ref=e32]
        - generic [ref=e33]:
          - heading "Price Range" [level=6] [ref=e34]
          - generic [ref=e35]:
            - textbox "Min Price" [ref=e37]
            - textbox "Max Price" [ref=e39]
        - generic [ref=e40]:
          - heading "Categories" [level=6] [ref=e41]
          - generic [ref=e43]: 
          - generic [ref=e44]:
            - checkbox [ref=e45]
            - generic [ref=e46]: fashion
          - generic [ref=e47]:
            - checkbox [ref=e48]
            - generic [ref=e49]: electronics
          - generic [ref=e50]:
            - checkbox [ref=e51]
            - generic [ref=e52]: household
        - generic [ref=e53]:
          - heading "Sub Categories" [level=6] [ref=e54]
          - generic [ref=e56]: 
          - generic [ref=e57]:
            - checkbox [ref=e58]
            - generic [ref=e59]: t-shirts
          - generic [ref=e60]:
            - checkbox [ref=e61]
            - generic [ref=e62]: shirts
          - generic [ref=e63]:
            - checkbox [ref=e64]
            - generic [ref=e65]: shoes
          - generic [ref=e66]:
            - checkbox [ref=e67]
            - generic [ref=e68]: mobiles
          - generic [ref=e69]:
            - checkbox [ref=e70]
            - generic [ref=e71]: laptops
        - generic [ref=e72]:
          - heading "Search For" [level=6] [ref=e73]
          - generic [ref=e75]: 
          - generic [ref=e76]:
            - checkbox [ref=e77]
            - generic [ref=e78]: men
          - generic [ref=e79]:
            - checkbox [ref=e80]
            - generic [ref=e81]: women
    - generic [ref=e82]:
      - generic [ref=e83]:
        - generic [ref=e84]:
          - generic [ref=e85]: Showing 3 results |
          - generic [ref=e86]: User can only see maximum 9 products on a page
        - generic [ref=e87]:
          - generic [ref=e89]:
            - img [ref=e90]
            - generic [ref=e91]:
              - heading "ADIDAS ORIGINAL" [level=5] [ref=e92]
              - generic [ref=e94]: $ 11500
              - button "View" [ref=e95] [cursor=pointer]:
                - generic [ref=e96]: 
                - text: View
              - button " Add To Cart" [ref=e97] [cursor=pointer]:
                - generic [ref=e98]: 
                - text: Add To Cart
          - generic [ref=e100]:
            - img [ref=e101]
            - generic [ref=e102]:
              - heading "ZARA COAT 3" [level=5] [ref=e103]
              - generic [ref=e105]: $ 11500
              - button "View" [ref=e106] [cursor=pointer]:
                - generic [ref=e107]: 
                - text: View
              - button " Add To Cart" [ref=e108] [cursor=pointer]:
                - generic [ref=e109]: 
                - text: Add To Cart
          - generic [ref=e111]:
            - img [ref=e112]
            - generic [ref=e113]:
              - heading "iphone 13 pro" [level=5] [ref=e114]
              - generic [ref=e116]: $ 55000
              - button "View" [ref=e117] [cursor=pointer]:
                - generic [ref=e118]: 
                - text: View
              - button " Add To Cart" [active] [ref=e119] [cursor=pointer]:
                - generic [ref=e120]: 
                - text: Add To Cart
      - list "Pagination" [ref=e125]:
        - listitem [ref=e126]:
          - text: «
          - generic [ref=e127]:
            - text: Previous
            - generic [ref=e128]: page
        - listitem [ref=e129]:
          - generic [ref=e130]: You're on page
          - text: "1"
        - listitem [ref=e131]:
          - generic [ref=e132]:
            - text: Next
            - generic [ref=e133]: page
          - text: »
    - generic [ref=e134]: Design and Developed By - Kunal Sharma
  - generic "Login Successfully" [ref=e137]
```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | //import { test } from '../../fixtures/auth.fixture'
  3  | import { PageManager } from '../../pages/client/clientSitePageManager'
  4  | import data from '../../utils/clientSiteSingleData.json'
  5  | 
  6  | test(`Purchase ${data.productName}`, async ({ page }) => {
  7  |   const pageManager = new PageManager(page)
  8  |   const loginPage = pageManager.getLoginPage()
  9  |   await loginPage.goToSite()
  10 |   await loginPage.loginToSite(data.emailId, data.password)
  11 |   await loginPage.verifyLoginSuccessful()
  12 | 
  13 |   const dashboardPage = pageManager.getDashboardPage()
  14 |   //await dashboardPage.goToSite()
  15 |   await dashboardPage.addToCartButton(data.productName).click();
> 16 |   await dashboardPage.cartButton.click();
     |                                  ^ Error: locator.click: Test timeout of 30000ms exceeded.
  17 |   await dashboardPage.verifyCartPageNavigation()
  18 | 
  19 |   const cartPage = pageManager.getCartPage()
  20 |   await cartPage.verifyCartHasProduct(data.productName)
  21 |   cartPage.getProductBuyNow(data.productName).click();
  22 |   await cartPage.verifyCheckoutPageNavigation()
  23 | 
  24 |   const checkoutPage = pageManager.getCheckoutPage()
  25 |   await checkoutPage.waitForPaymentInfo()
  26 |   await checkoutPage.verifyCreditCardPrePopulatedValue(data.creditCardNumber)
  27 |   await checkoutPage.verifyEmailIdInShippingInfo(data.emailId)
  28 |   await checkoutPage.cvvField.fill(data.cvv);
  29 |   await checkoutPage.nameOnCardField.fill(data.name);
  30 |   await checkoutPage.coupon.fill(data.couponValue);
  31 |   await checkoutPage.applyButton.click()
  32 |   await checkoutPage.verifyCouponApplied()
  33 |   await checkoutPage.country.pressSequentially(data.countryName.substring(0, 3), { delay: 150 });
  34 |   await checkoutPage.countryDropdown.first().waitFor();
  35 |   await checkoutPage.pickCountryFromDropDown(data.countryName)
  36 |   await checkoutPage.placeOrderButton.click();
  37 |   await checkoutPage.verifyThankyouPageNavigation()
  38 |   await checkoutPage.verifyOrderIdVisibleInOrderHistory()
  39 | });
```