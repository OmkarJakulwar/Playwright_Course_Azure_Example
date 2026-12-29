const { expect } = require('@playwright/test');
const { Given, When, Then } = require('@cucumber/cucumber')


Given('A Login to Ecommerce Application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
  // Login to Appplication
  const loginPage = this.pageObjectManager.getLoginPage()
  await loginPage.gotoURL("https://rahulshettyacademy.com/client")
  await loginPage.validLogin(username, password);
});

When('Add {string} to Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  this.dashboardPage = this.pageObjectManager.getDashboardPage();
  await this.dashboardPage.searchProductAddToCart(productName);
  await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  const cartPage = this.pageObjectManager.getCartPage();
  await cartPage.verifyItemIsDisplayedInCart(productName);
  await cartPage.checkOut();
});

When('Enter valid details and Place the Order', { timeout: 100 * 1000 }, async function () {
  // Write code here that turns the phrase above into concrete actions
  const orderPaymentPage = this.pageObjectManager.getOrdersPaymentPage();
  await orderPaymentPage.enterCreditCartInformation("2207889744578879", "10", "29", "457", "Omi Jack");
  await orderPaymentPage.applyCouponAndVerifyCouponApplied("rahulshettyacademy");
  await orderPaymentPage.searchCountryAndSelect("ind", " India");
  await orderPaymentPage.verifyEmailId("omkarjakulwar95@gmail.com");
  this.orderId = await orderPaymentPage.placeOrderAndGetOrderId();
  console.log(this.orderId);
});

Then('Verify placed order should be displayed in Order History Page', async function () {
  // Write code here that turns the phrase above into concrete actions
  await this.dashboardPage.navigateToOrders();

  const ordersHistoryPage = this.pageObjectManager.getOrdersHistoryPage();
  ordersHistoryPage.searchOrderAndSelect(this.orderId);
  expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});

Given('A Login to Ecommerce Application2 with {string} and {string}', async function (username, password) {
  const userName = this.page.locator("#username");
  const passWord = this.page.locator("[type='password']");
  const signInButton = this.page.locator("#signInBtn");
  // Navigate to the starting URL of the web application.
  await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await this.page.title());
  await userName.fill(username);
  await passWord.fill(password);
  await signInButton.click();
});

Then('Verify error message should be displayed on the page', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText("Incorrect ");
});

