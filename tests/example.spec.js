const {test} = require('@playwright/test');

test("login sucessfull", ({browser})=> {
    const browserContext = browser.newContext();
    const page = browserContext.newPage();

    
})