const {test, expect} = require('@playwright/test');

test('@API Browser Context Playwright Test', async ({browser}) => {

    // Creates a fresh browser context. Playwright creates a new incognito browser context for every test, 
    // so we can use a single instance of the browser.
    const context = await browser.newContext();

    // Create a new page in the browser context.
    const page = await context.newPage();
    await page.route("**/*.css", route=> route.abort());
    const userName = page.locator("#username");
    const password = page.locator("[type='password']");
    const signInButton = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");
    console.log("request Calls: ")
    page.on('request', request=> console.log(request.url()));
    console.log("response Calls and their status codes: ")
    page.on('response', response=> console.log(response.url(), response.status()));
    // Navigate to the starting URL of the web application.
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());

    // test case 1: check whether the error message is displayed when the user enters incorrect credentials.
    await userName.fill("rahulshetty");
    await password.fill("Learning@830$3mK2");
    await signInButton.click();
    console.log(await page.locator("[style*='block']").textContent()); 
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect ");

    // test case 2: check whether the user is able to login successfully with correct credentials.
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signInButton.click();
    // console.log(await cardTitles.first().textContent());

    // to wait for the first card title to be visible before asserting its text content, we can use the waitFor method on the locator.
    // await expect(cardTitles.first()).toContainText("iphone X");

    // to get card titles by its index, we can use the nth method on the locator. 
    // console.log(await cardTitles.nth(1).textContent());

    // to get wait for the page to load completely before asserting the card titles, we can use the waitForLoadState method on the page.
    await page.waitForLoadState('networkidle');

    // to get first card title, we can use the first method on the locator and then use waitFor method to wait for the element to be visible before asserting its text content.
    await cardTitles.first().waitFor();

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});

// This test is marked with test.only, which means that only this test will be executed when running the test suite.
test('Page Playwright Test', async ({page}) => {

    // no need to create a new context or page, Playwright will create a new page for each test automatically 
    // when you  don't need any agruments like context or browser.
    await page.goto('https://google.com');
    
    // Assert that the page title is "Google" using Playwright's expect API.
    await expect(page).toHaveTitle("Google");
    console.log(await page.title());
});


test('UI Controls', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const userName = page.locator("#username");
    const password = page.locator("[type='password']");
    const dropdown = page.locator("select.form-control");
    const signInButton = page.locator("#signInBtn");
    const docLink = page.locator("[href*='documents-request']");

    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");

    await page.locator("#usertype[value='user']").click();
    await page.locator("#okayBtn").click();

    await dropdown.selectOption("consult");

    await page.locator("#terms").check();

    console.log(await page.locator("#terms").isChecked());
    console.log(await page.locator("#usertype[value='user']").isChecked());
    await expect(page.locator("#usertype[value='user']")).toBeChecked();
    await page.locator('#terms').uncheck();
    console.log(await page.locator("#terms").isChecked());

    // await is inside the expect because wherever the action is performed we need await.
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    await expect(docLink).toHaveAttribute("class", "blinkingText");
    
});

test("Child Window or Tabs Switching", async ({browser})=> {

    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const docLink = page.locator("[href*='documents-request']");

    // new browser tab switching 
    const [newPage] = await Promise.all([
        browserContext.waitForEvent('page'),
        docLink.click(),    
    ])
    
    const text = await newPage.locator(".red").textContent();
    console.log(text);

    const textarray = text.split("@");
    const domain = textarray[1].split(" ")[0];
    console.log(domain);

    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
    await page.pause();
})