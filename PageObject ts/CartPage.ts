import { Locator, Page } from "@playwright/test";

const {expect} = require('@playwright/test');
export class CartPage {
    page: Page;
    cartProducts: Locator;
    checkoutButton: Locator;
    paymentTitleVisible: Locator;
    constructor(page:Page) {
        this.page = page;
        this.cartProducts = this.page.locator("div li").first(); // error
        this.checkoutButton = this.page.locator('button[type="button"]').nth(1);
        this.paymentTitleVisible = this.page.locator(".payment__title").first();
    }

    async verifyItemIsDisplayedInCart(productName:string) {
        await this.cartProducts.waitFor();
        const itemvisibleoncart = await this.getProductLocator(productName).isVisible();
        console.log(itemvisibleoncart);
        expect(itemvisibleoncart).toBeTruthy();
    }

    async checkOut() {
        await this.checkoutButton.click();
        await this.paymentTitleVisible.waitFor();
    }

    getProductLocator(productName:string){
        return this.page.locator(`h3:has-text('${productName}')`)
    }
}

// module.exports = { CartPage }; this export we use to do in javascript