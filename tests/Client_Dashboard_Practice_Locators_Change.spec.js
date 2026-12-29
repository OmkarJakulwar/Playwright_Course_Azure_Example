const {test, expect} =  require('playwright/test')

// it will skip from parallel execution of test files
test.skip("Changing all workflow to inbuild locators", async ({page})=> {
    const email = "omkarjakulwar95@gmail.com"
    const dropdown = page.locator(".ta-results");

    await page.goto("https://rahulshettyacademy.com/client")
    await page.getByPlaceholder('email@example.com').fill("omkarjakulwar95@gmail.com");
    await page.getByPlaceholder('enter your passsword').fill("Omkar@1234");

    await page.getByRole("button", {name: "Login"}).click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button", {name: "Add To Cart"}).click();
    await page.locator(".card-body b").first().waitFor();
    await page.getByRole("listitem").filter({hasText: "Cart"}).click();

    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole("listitem").filter({hasText: "Checkout"}).getByRole("button").click();

    await page.locator(".payment__title").first().waitFor();

    await page.locator(".field", {hasText: "Credit Card Number"}).getByRole("textbox").fill("2207889744578879");
    await page.getByRole("combobox").first().selectOption('10')
    await page.getByRole("combobox").last().selectOption('29');
    await page.locator(".field", {hasText: "CVV Code"}).getByRole("textbox").fill("487");
    await page.locator(".field", {hasText: "Name on Card"}).getByRole("textbox").fill("Omi Jack");
    await page.locator(".field", {hasText: "Apply Coupon"}).getByRole("textbox").fill("rahulshettyacademy");
    await page.getByRole("button", {name: "Apply Coupon"}).click();
    await page.locator("div p[style*='color: green']").waitFor();
    await expect(page.getByText("* Coupon Applied")).toBeVisible();

    await page.getByPlaceholder("Select Country").pressSequentially("ind", {delay: 150});
    await page.getByRole("button", {name: "India"}).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();


    const rawOrderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(rawOrderId);

    const orderId = rawOrderId.split('|')[1].trim();

    await page.locator('.em-spacer-1 [routerlink*="/dashboard/myorders"]').click();
    await page.getByRole("table").waitFor();

    await expect(page.getByRole("row").filter({hasText: orderId})).toBeVisible();
    await page.getByRole("row").filter({hasText: orderId}).getByRole("button", {name: "View"}).click();
    await expect(page.getByText("Thank you for Shopping With Us")).toBeVisible();
    await expect(page.getByText(orderId)).toBeVisible();
    await page.pause();
})
