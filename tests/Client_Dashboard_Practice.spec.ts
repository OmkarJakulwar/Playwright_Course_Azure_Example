import {test, expect } from 'playwright/test'
import{customTest} from '../Utils _ts/testdata_base_json_fixture'
import { PageObjectManager } from '../PageObject ts/PageObjectManager.js';

import testdataset from '../Utils _ts/placeOrderTestData.json';

for(const data of testdataset)
{
test(`login_client_dashboard_addToCart for ${data.productName}`, async ({page}, testInfo)=> {
    test.setTimeout(60000);

    // to log the cores used of how many workers
    // console.log(require('os').cpus().length);
    console.log(`Worker: ${testInfo.workerIndex}, Parallel: ${testInfo.parallelIndex}`);
    //POM Class Object 
    const pageObjectManager = new PageObjectManager(page);
    // Login to Appplication
    const loginPage = pageObjectManager.getLoginPage();
    await loginPage.gotoURL();
    await loginPage.validLogin(data.userName, data.password);

    // Find Product on DashboardPage and Add to Cart
    const dashboardPage = pageObjectManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(data.productName);
    await dashboardPage.navigateToCart();
    
    const cartPage = pageObjectManager.getCartPage();
    await cartPage.verifyItemIsDisplayedInCart(data.productName);
    await cartPage.checkOut();

    const orderPaymentPage = pageObjectManager.getOrdersPaymentPage();
    await orderPaymentPage.enterCreditCartInformation(data.cardNumber,data.expiryMonth,data.expiryDate,data.cvv, data.nameOnCard);
    await orderPaymentPage.applyCouponAndVerifyCouponApplied(data.coupon);
    await orderPaymentPage.searchCountryAndSelect(data.countryCode,data.countryName);
    await orderPaymentPage.verifyEmailId(data.userName);
    let orderId:any;
    orderId = await orderPaymentPage.placeOrderAndGetOrderId();
    console.log(orderId);
    await dashboardPage.navigateToOrders();
    
    const ordersHistoryPage = pageObjectManager.getOrdersHistoryPage();
    ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
})
}

customTest("custom test data fixture", async ({page, testDataForOrders})=> {

    //POM Class Object 
    const pageObjectManager = new PageObjectManager(page);
    // Login to Appplication
    const loginPage = pageObjectManager.getLoginPage()
    await loginPage.gotoURL();
    await loginPage.validLogin(testDataForOrders.userName, testDataForOrders.password);

    // Find Product on DashboardPage and Add to Cart
    const dashboardPage = pageObjectManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(testDataForOrders.productName);
    await dashboardPage.navigateToCart();
    
    const cartPage = pageObjectManager.getCartPage();
    await cartPage.verifyItemIsDisplayedInCart(testDataForOrders.productName);
    await cartPage.checkOut();
})