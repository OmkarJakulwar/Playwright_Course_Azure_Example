class DashboardPage {
    constructor(page) {
        this.page = page;
        this.productTitles = this.page.locator(".card-body b");
        this.allProducts = this.page.locator(".card-body");
        this.cart = this.page.locator('[routerlink*="cart"]');
        this.orders = this.page.locator("button[routerlink*='myorders']");
    }

    async searchProductAddToCart(productName) {
        const titles_products = await this.productTitles.allTextContents();
        console.log(titles_products);
        const count = await this.allProducts.count();
        console.log(count);
        for (let i = 0; i < count; ++i) {
            if (await this.allProducts.nth(i).locator("b").textContent() === productName) {
                await this.allProducts.nth(i).getByText(" Add To Cart").click();
                break;
            }
        }
    }

    async navigateToCart(){
        await this.cart.click();
    }

    async navigateToOrders(){
        await this.orders.click();
    }

    
}

module.exports = {DashboardPage};