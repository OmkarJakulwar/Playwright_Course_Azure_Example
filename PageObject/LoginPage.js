class LoginPage {
    constructor(page)
    {
        this.page = page;
        this.userName = this.page.locator("#userEmail");
        this.password = this.page.locator("#userPassword");
        this.loginButton = this.page.locator("#login");
    }

    async gotoURL(url){
        await this.page.goto(url);
    }

    async validLogin(userName, password) { 
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
        
    }

}

module.exports = {LoginPage};