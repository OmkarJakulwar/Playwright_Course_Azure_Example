const {test, expect, request} =  require('playwright/test')
const {APIUtils} = require('../Utils/APIUtils')
const loginPayload = {userEmail:"omkarjakulwar95@gmail.com",userPassword:"Omkar@1234"};
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};
const orderResponseFakePayload = {data:[],message:"No Orders"};

let response;
test.beforeAll( async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.getOrderId(orderPayload);
});

test("@API login_client_dashboard_addToCart", async ({page})=> {

    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, response.token);
    
    await page.goto("https://rahulshettyacademy.com/client");
    console.log(response.message);

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(orderResponseFakePayload);
            route.fulfill({
            response,
            body,
        });
    });

    await page.locator('[routerlink*="/dashboard/myorders"]').click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")

    console.log(await page.locator(".mt-4").textContent());
})
