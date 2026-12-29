const {expect} =  require('playwright/test')
const {customTest} = require('../Utils/Fixture');

customTest('Fixture Demo', async ({authenticatedLoginPage, createOrderPage, testDataForOrder}) => {
    await authenticatedLoginPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedLoginPage.locator("[routerlink*='/dashboard/myorders']").click();
    await authenticatedLoginPage.getByRole("table").waitFor();
    await expect(authenticatedLoginPage.getByText(createOrderPage.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);
})
