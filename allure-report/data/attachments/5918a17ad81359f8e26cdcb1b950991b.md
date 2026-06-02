# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: client\orderProductParameterization.spec.ts >> Purchase iphone 13 pro
- Location: tests\client\orderProductParameterization.spec.ts:9:8

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /dashboard\/thank/
Received string:  "https://rahulshettyacademy.com/client/#/dashboard/order?prop=%5B%226960ea76c941646b7a8b3dd5%22%5D"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × unexpected value "https://rahulshettyacademy.com/client/#/dashboard/order?prop=%5B%226960ea76c941646b7a8b3dd5%22%5D"

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire":
    - /url: https://techsmarthire.com/
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart 1"
    - listitem:
      - button "Sign Out"
- text: "iphone 13 pro $ 55000 Quantity: 1"
- list:
  - listitem: Apple phone
- text: Payment Method Credit Card Paypal SEPA Invoice Personal Information Credit Card Number
- textbox: 4542 9931 9292 2293
- text: Expiry Date
- combobox:
  - option "01" [selected]
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
- combobox:
  - option "01"
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
  - option "13"
  - option "14"
  - option "15"
  - option "16" [selected]
  - option "17"
  - option "18"
  - option "19"
  - option "20"
  - option "21"
  - option "22"
  - option "23"
  - option "24"
  - option "25"
  - option "26"
  - option "27"
  - option "28"
  - option "29"
  - option "30"
  - option "31"
- text: CVV Code ?
- textbox: "452"
- text: Name on Card
- textbox: Arya S Kumar
- text: Apply Coupon
- textbox: rahulshettyacademy
- paragraph: "* Coupon Applied"
- button "Apply Coupon"
- text: Shipping Information aryas@test.com
- textbox: aryas@test.com
- textbox "Select Country": India
- text: Place Order
```

# Test source

```ts
  1  | import { Page, Locator, expect } from "@playwright/test";
  2  | 
  3  | export class CheckoutPage {
  4  |     readonly page: Page;
  5  |     readonly creditCardNumberField: Locator
  6  |     readonly cvvField: Locator
  7  |     readonly nameOnCardField: Locator
  8  |     readonly coupon: Locator
  9  |     readonly applyButton: Locator
  10 |     readonly placeOrderButton: Locator
  11 |     readonly country: Locator
  12 |     readonly countryDropdown: Locator
  13 | 
  14 |     constructor(page: Page) {
  15 |         this.page = page
  16 |         this.creditCardNumberField = page.locator('div.form__cc div.row').filter({ hasText: 'Credit Card Number' }).locator('input')
  17 |         this.cvvField = page.locator('div.form__cc div.row').locator('div.field.small:has(span.numberCircle) input')
  18 |         this.nameOnCardField = page.locator('div.form__cc div.row').locator('div.field:has(div.title:text-is("Name on Card")) input')
  19 |         this.coupon = page.locator('input[name="coupon"]')
  20 |         this.applyButton = page.getByRole('button', { name: 'Apply Coupon' })
  21 |         this.placeOrderButton = page.locator('a:has-text("PLACE ORDER")');
  22 |         this.country = page.getByPlaceholder("Select Country")
  23 |         this.countryDropdown = page.locator(".ta-results button")
  24 |     }
  25 | 
  26 |     async waitForPaymentInfo() {
  27 |         await this.page.locator('div.payment__info').waitFor();
  28 |     }
  29 | 
  30 |     async pickCountryFromDropDown(countryName: string) {
  31 |         const optionsCount = await this.countryDropdown.count();
  32 |         for (let i = 0; i < optionsCount; ++i) {
  33 |             const text = await this.countryDropdown.nth(i).textContent();
  34 |             if (text?.trim().toLowerCase() === countryName.trim().toLowerCase()) {
  35 |                 await this.countryDropdown.nth(i).click();
  36 |                 break;
  37 |             }
  38 |         }
  39 |     }
  40 | 
  41 |     //Assert that credit card number field is not empty and has the expected value
  42 |     async verifyCreditCardPrePopulatedValue(creditCardNumber: string) {
  43 |         const creditCardNumberValue = await this.creditCardNumberField.inputValue();
  44 |         expect(creditCardNumberValue).toBe(creditCardNumber);
  45 |     }
  46 | 
  47 |     //Assert email id in shipping info
  48 |     async verifyEmailIdInShippingInfo(emailId: string) {
  49 |         await expect(this.page.getByText(emailId)).toBeVisible();
  50 |     }
  51 | 
  52 |     //Assert that coupon is applied
  53 |     async verifyCouponApplied() {
  54 |         await expect(this.page.locator('p:has-text("* Coupon Applied")')).toBeVisible();
  55 |     }
  56 | 
  57 |     async verifyThankyouPageNavigation() {
  58 |         //Assert navigation to order confirmation page and verify order details
> 59 |         await expect(this.page).toHaveURL(/dashboard\/thank/);
     |                                 ^ Error: expect(page).toHaveURL(expected) failed
  60 |         expect(this.page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
  61 |     }
  62 | 
  63 |     async verifyOrderIdVisibleInOrderHistory() {
  64 |         const orderNumberString = await this.page.locator('td.em-spacer-1 label.ng-star-inserted').textContent();
  65 |         const orderNumber = orderNumberString?.trim().split('|')[1]?.trim() || " ";
  66 |         const orderHistory = this.page.locator('label[routerlink="/dashboard/myorders"]')
  67 |         await orderHistory.click()
  68 |         //Assert navigation to order history page and verify that the order number is visible in order history
  69 |         await expect(this.page).toHaveURL(/dashboard\/myorders/);
  70 |         await expect(this.page.getByText(orderNumber)).toBeVisible();
  71 |     }
  72 | }
```