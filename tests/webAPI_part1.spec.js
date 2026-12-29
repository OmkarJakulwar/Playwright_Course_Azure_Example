const {test, expect, request} =  require('playwright/test')
const {APIUtils} = require('../Utils/APIUtils')
const loginPayload = {userEmail:"omkarjakulwar95@gmail.com",userPassword:"Omkar@1234"};
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};
let response;
test.beforeAll( async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.getOrderId(orderPayload);
});

test("login_client_dashboard_addToCart", async ({page})=> {

    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, response.token);
    
    await page.goto("https://rahulshettyacademy.com/client");
    console.log(response.message);
    await page.locator('[routerlink*="/dashboard/myorders"]').click();
    await page.locator(".table").waitFor();
    const orderhistorytable = page.locator("table .ng-star-inserted ");
    const orderhistorys = await orderhistorytable.count()
    console.log(orderhistorys);
    for(let i=0; i<orderhistorys; ++i){
        const roworderid = await orderhistorytable.nth(i).locator("[scope='row']").textContent();
        if ( response.orderId.includes(roworderid) ){
            expect(await orderhistorytable.nth(i).locator("[scope='row']").isVisible());
            console.log("Your Placed order is present in order history table")
            await orderhistorytable.nth(i).locator("td .btn-primary").click();
            break;
        }
    }
    await page.pause();
    await expect(page.locator(".tagline")).toHaveText("Thank you for Shopping With Us");
    
})


// verify if order created is showing in order history page

