const {LoginPage} = require('../PageObject/LoginPage');
const {DashboardPage} = require('../PageObject/DashboardPage');
const { CartPage } = require('../PageObject/CartPage');
const { OrderPaymentPage } = require('../PageObject/OrderPaymentPage');
const { OrdersHistoryPage } = require('../PageObject/OrderHistoryPage');

class PageObjectManager {
    constructor(page) 
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.ordersPaymentPage = new OrderPaymentPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    }
getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashboardPage;
}
getOrdersHistoryPage()
{
    return this.ordersHistoryPage;
}

getOrdersPaymentPage()
{
    return this.ordersPaymentPage;
}
}
module.exports = {PageObjectManager};