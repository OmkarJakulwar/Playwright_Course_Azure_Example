const { expect } = require('@playwright/test');
class OrderPaymentPage {
    constructor(page) {
        this.page = page;
        this.cardNumber = this.page.locator("[value*='4542 9931']");
        this.expiryMonth = this.page.locator("select.input").first();
        this.expiryDate = this.page.locator("select.input").last();
        this.cvv = this.page.locator(".field", {hasText: "CVV Code"});
        this.nameOnCard = this.page.locator(".field [type='text']").nth(2);
        this.coupon = this.page.locator(".field [name='coupon']");
        this.applyCouponButton = this.page.locator("button[type='submit']");
        this.verifyCouponApplied = this.page.locator("div p[style*='color: green']");
        this.dropdown = this.page.locator(".ta-results");
        this.country = this.page.locator("[placeholder*='Select Country']");
        this.emailId = this.page.locator(".user__name [type='text']").first();
        this.placeOrderButton = this.page.locator(".actions a");
        this.orderConfirmationText = this.page.locator(".hero-primary");
        this.orderId = this.page.locator(".em-spacer-1 .ng-star-inserted");
    }


    async enterCreditCartInformation(cardNumber, expiryMonth, expiryDate, cvv, nameOnCard){
        await this.cardNumber.fill(cardNumber);
        await this.expiryMonth.selectOption(expiryMonth);
        await this.expiryDate.selectOption(expiryDate);
        await this.cvv.getByRole("textbox").fill(cvv);
        await this.nameOnCard.fill(nameOnCard);
    }

    async applyCouponAndVerifyCouponApplied(enterCoupon) {
        await this.coupon.fill("");
        await this.coupon.fill(enterCoupon);
        await this.applyCouponButton.click();
        await this.verifyCouponApplied.waitFor();
        const coupongreen = this.verifyCouponApplied.isVisible();
        expect(coupongreen).toBeTruthy();
    }

    async searchCountryAndSelect(countryCode, countryName) {
        await this.country.pressSequentially(countryCode, { delay: 150 });
        await this.dropdown.waitFor();
        const options_count = await this.dropdown.locator("button").count();
        for (let i = 0; i < options_count; ++i) {
            if (await this.dropdown.locator("button").nth(i).textContent() === countryName) {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }
    }

    async verifyEmailId(userName){
        await expect(this.emailId).toHaveText(userName);
    }

    async placeOrderAndGetOrderId(){
        await this.placeOrderButton.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();
    }

    

}
module.exports = { OrderPaymentPage };