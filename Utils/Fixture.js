const base = require('@playwright/test');
const {APIUtils} = require('./APIUtils.js');
const {request} = require('@playwright/test');

const loginPayload = {userEmail:"omkarjakulwar95@gmail.com",userPassword:"Omkar@1234"};
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};

exports.customTest = base.test.extend({
    authenticatedLoginPage: async ({ page }, use) => {
        await page.goto("https://rahulshettyacademy.com/client")
        await page.getByPlaceholder('email@example.com').fill("omkarjakulwar95@gmail.com");
        await page.getByPlaceholder('enter your passsword').fill("Omkar@1234");
        await page.getByRole("button", { name: "Login" }).click();
        await page.waitForLoadState('networkidle');
        await page.locator(".card-body b").first().waitFor();
        await use(page);
        //tear down
        await page.close();
    },
    createOrderPage: async ({ }, use) => {
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const response = await apiUtils.getOrderId(orderPayload);
        await use(response);
        // tear down
        await apiContext.dispose();
    },
    testDataForOrder : {
        productName: 'ADIDAS ORIGINAL'
    }
})