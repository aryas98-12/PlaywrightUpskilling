import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
    readonly page: Page;
    readonly cart: Locator;
    readonly cartItems: Locator

    constructor(page: Page) {
        this.page = page
        this.cart = page.locator('div[class="cart"]');
        this.cartItems = page.locator('div[class="cart"] ul')
    }

    async verifyCartHasProduct(productName: string) {
        await expect(this.cartItems).toHaveCount(1);  //Assert cart is not empty
        await expect(this.cart).toContainText(`${productName}`);  //Assert correct product is added to cart
    }

    getProductBuyNow(productName: string) {
        return this.cart.filter({ hasText: `${productName}` }).first().getByRole('button', { name: 'Buy Now' })
    }

    async verifyCheckoutPageNavigation() {
        await expect(this.page).toHaveURL(/dashboard\/order/);
    }
}