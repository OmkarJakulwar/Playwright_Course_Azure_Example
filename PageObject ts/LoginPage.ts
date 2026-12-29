import { Locator, Page } from "@playwright/test";

export class LoginPage {
    page: Page;
    userName: Locator;
    password: Locator;
    loginButton: Locator;
    constructor(page:Page)
    {
        this.page = page;
        this.userName = this.page.locator("#userEmail");
        this.password = this.page.locator("#userPassword");
        this.loginButton = this.page.locator("#login");
    }

    async validLogin(userName:string, password:string) {
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
        
    }

    async gotoURL(){
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

}