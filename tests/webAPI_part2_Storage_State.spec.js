const path = require('node:path');
const {test, expect} =  require('playwright/test')
let webContext;

test.beforeAll(async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client")
    await page.locator("#userEmail").fill("omkarjakulwar95@gmail.com");
    await page.locator("#userPassword").fill("Omkar@1234");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    // with the new context within this create a storage state and store it as state.json file
    await context.storageState({path: 'state.json'});
    // once the storage state is stored in json file then create a new browser context and feed the existing storage state into it.
    webContext = await browser.newContext({storageState: 'state.json'})
}) 

test("save session storage and inject into new browser context", async ()=> {
    
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client")
    await page.waitForLoadState('networkidle');
    const productName = "ZARA COAT 3";
    const email = "omkarjakulwar95@gmail.com"
    const all_Products = page.locator(".card-body");
    const cart = page.locator('[routerlink*="cart"]')
    const dropdown = page.locator(".ta-results");
    
    await page.locator(".card-body b").first().waitFor();
    const titles_products = await page.locator(".card-body b").allTextContents();
    console.log(titles_products);
    const count = await all_Products.count();
    console.log(count);

    // Add to Cart
    for(let i=0; i<count; ++i){
        if (await all_Products.nth(i).locator("b").textContent() === productName){
            await all_Products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await cart.click();  
    await page.locator("div li").first().waitFor();
    const itemvisibleoncart = await page.locator("h3:has-text('Zara Coat 3')").isVisible();
    console.log(itemvisibleoncart);
    expect(itemvisibleoncart).toBeTruthy();

    await page.locator('button[type="button"]').nth(1).click();
    await page.locator(".payment__title").first().waitFor();
    await page.locator("[value*='4542 9931']").fill("2207889744578879");
    await page.locator("select.input").first().selectOption('10');
    await page.locator("select.input").last().selectOption('29');
    await page.locator(".field.small [type='text']").nth(0).fill("452");
    await page.locator(".field [type='text']").nth(2).fill("Omi Jack");
    await page.locator(".field [name='coupon']").fill("rahulshettyacademy");
    await page.locator("button[type='submit']").click();
    await page.locator("div p[style*='color: green']").waitFor();
    const coupongreen = await page.locator("div p[style*='color: green']").isVisible();
    expect(coupongreen).toBeTruthy();

    await page.locator("[placeholder*='Select Country']").pressSequentially("ind", {delay: 150});
    await dropdown.waitFor();
    const options_count = await dropdown.locator("button").count();
    for(let i=0; i<options_count; ++i){
        if (await dropdown.locator("button").nth(i).textContent() === " India"){
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".actions a").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator('.em-spacer-1 [routerlink*="/dashboard/myorders"]').click();
    await page.locator(".table").waitFor();
    const orderhistorytable = page.locator("table .ng-star-inserted ");
    const orderhistorys = await orderhistorytable.count()
    console.log(orderhistorys);
    for(let i=0; i<orderhistorys; ++i){
        const roworderid = await orderhistorytable.nth(i).locator("[scope='row']").textContent();
        if ( orderId.includes(roworderid) ){
            expect(await orderhistorytable.nth(i).locator("[scope='row']").isVisible());
            console.log("Your Placed order is present in order history table")
            await orderhistorytable.nth(i).locator("td .btn-primary").click();
            break;
        }
    }
    await expect(page.locator(".tagline")).toHaveText("Thank you for Shopping With Us");
})

test("test2", async()=> {
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client")
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles_products = await page.locator(".card-body b").allTextContents();
    console.log(titles_products);
})
