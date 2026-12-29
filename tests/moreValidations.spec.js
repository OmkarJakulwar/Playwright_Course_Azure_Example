const {test, expect} = require('@playwright/test');

// test.describe.configure({mode: "parallel"}); // to make every test run in parallel mode
// test.describe.configure({mode: "serial"}); // to make the test dependent in serial mode // if one test is dependent on other test then we will keep it in serial

test("@WEB popUp Validations", async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("www.google.com");
    // browser navigation
    // await page.goBack();
    // await page.goForward();
    await page.waitForLoadState('networkidle');
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-texbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();


    // handle popups
    await page.locator("#alertbtn").click();
    page.on('dialog', dialog => dialog.accept()); // click on ok button we use dialog.accept() 

    await page.locator("#confirmbtn").click();
    page.on('dialog', dialog => dialog.dismiss()); // click on cancel button we use dialog.dismiss()

    // mouse hover
    await page.locator("#mousehover").hover();
  

    // Frames
    const framePage = page.frameLocator("#courses-iframe");

    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framePage.locator(".text h2").textContent();
    console.log(textCheck.trim(" ")[1]);
})

test("screenshots & visual verifications", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.waitForLoadState('networkidle');
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'})
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'pageScreeenshot.png'})
    await expect(page.locator("#displayed-text")).toBeHidden();
})

// Initial screenshot -> store -> New screenshot compares both and check all the allignment and button etc and fails the test -> Visual Testing

test("Visual Testing", async ({page}) => {
    await page.goto("https://www.google.com/");
    await page.waitForLoadState('networkidle');
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

})