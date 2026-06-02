# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: client\orderProduct.spec.ts >> Purchase iphone 13 pro
- Location: tests\client\orderProduct.spec.ts:6:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('div[class="cart"] ul')
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" with timeout 5000ms
  - waiting for locator('div[class="cart"] ul')
    13 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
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
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [ref=e24]: 
          - text: Sign Out
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "My Cart" [level=1] [ref=e27]
      - button "Continue Shopping❯" [ref=e28] [cursor=pointer]
    - heading "No Products in Your Cart !" [level=1] [ref=e30]
```

# Test source

```ts
  1  | import { Page, Locator, expect } from "@playwright/test";
  2  | 
  3  | export class CartPage {
  4  |     readonly page: Page;
  5  |     readonly cart: Locator;
  6  |     readonly cartItems: Locator
  7  | 
  8  |     constructor(page: Page) {
  9  |         this.page = page
  10 |         this.cart = page.locator('div[class="cart"]');
  11 |         this.cartItems = page.locator('div[class="cart"] ul')
  12 |     }
  13 | 
  14 |     async verifyCartHasProduct(productName: string) {
> 15 |         await expect(this.cartItems).toHaveCount(1);  //Assert cart is not empty
     |                                      ^ Error: expect(locator).toHaveCount(expected) failed
  16 |         await expect(this.cart).toContainText(`${productName}`);  //Assert correct product is added to cart
  17 |     }
  18 | 
  19 |     getProductBuyNow(productName: string) {
  20 |         return this.cart.filter({ hasText: `${productName}` }).first().getByRole('button', { name: 'Buy Now' })
  21 |     }
  22 | 
  23 |     async verifyCheckoutPageNavigation() {
  24 |         await expect(this.page).toHaveURL(/dashboard\/order/);
  25 |     }
  26 | }
```