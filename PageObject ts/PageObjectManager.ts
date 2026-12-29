// const {LoginPage} = require('../PageObject/LoginPage'); // this is how we import from file in javascript
import { LoginPage } from "../PageObject ts/LoginPage";
import { DashboardPage } from "../PageObject ts/DashboardPage";
import { CartPage } from "../PageObject ts/CartPage";
import { OrderPaymentPage  } from "../PageObject ts/OrderPaymentPage";
import { OrdersHistoryPage  } from "../PageObject ts/OrderHistoryPage";
import { Page } from "@playwright/test";

export class PageObjectManager {
    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage: CartPage;
    ordersPaymentPage: OrderPaymentPage;
    ordersHistoryPage: OrdersHistoryPage;
    constructor(page:Page) 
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