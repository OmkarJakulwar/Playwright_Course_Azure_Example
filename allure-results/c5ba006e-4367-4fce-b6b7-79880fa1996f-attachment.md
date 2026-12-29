# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidations.spec.js >> screenshots & visual verifications
- Location: tests/moreValidations.spec.js:38:1

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://rahulshettyacademy.com/AutomationPractice/
Call log:
  - navigating to "https://rahulshettyacademy.com/AutomationPractice/", waiting until "load"

```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | 
  3  | // test.describe.configure({mode: "parallel"}); // to make every test run in parallel mode
  4  | // test.describe.configure({mode: "serial"}); // to make the test dependent in serial mode // if one test is dependent on other test then we will keep it in serial
  5  | 
  6  | test("@WEB popUp Validations", async ({page}) => {
  7  | 
  8  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  9  |     // await page.goto("www.google.com");
  10 |     // browser navigation
  11 |     // await page.goBack();
  12 |     // await page.goForward();
  13 | 
  14 |     await expect(page.locator("#displayed-text")).toBeVisible();
  15 |     await page.locator("#hide-texbox").click();
  16 |     await expect(page.locator("#displayed-text")).toBeHidden();
  17 | 
  18 | 
  19 |     // handle popups
  20 |     await page.locator("#alertbtn").click();
  21 |     page.on('dialog', dialog => dialog.accept()); // click on ok button we use dialog.accept() 
  22 | 
  23 |     await page.locator("#confirmbtn").click();
  24 |     page.on('dialog', dialog => dialog.dismiss()); // click on cancel button we use dialog.dismiss()
  25 | 
  26 |     // mouse hover
  27 |     await page.locator("#mousehover").hover();
  28 |   
  29 | 
  30 |     // Frames
  31 |     const framePage = page.frameLocator("#courses-iframe");
  32 | 
  33 |     await framePage.locator("li a[href*='lifetime-access']:visible").click();
  34 |     const textCheck = await framePage.locator(".text h2").textContent();
  35 |     console.log(textCheck.trim(" ")[1]);
  36 | })
  37 | 
  38 | test("screenshots & visual verifications", async ({page}) => {
> 39 |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     |                ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://rahulshettyacademy.com/AutomationPractice/
  40 |     await expect(page.locator("#displayed-text")).toBeVisible();
  41 |     await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'})
  42 |     await page.locator("#hide-textbox").click();
  43 |     await page.screenshot({path: 'pageScreeenshot.png'})
  44 |     await expect(page.locator("#displayed-text")).toBeHidden();
  45 | })
  46 | 
  47 | // Initial screenshot -> store -> New screenshot compares both and check all the allignment and button etc and fails the test -> Visual Testing
  48 | 
  49 | test("Visual Testing", async ({page}) => {
  50 |     await page.goto("https://www.google.com/");
  51 |     await page.waitForLoadState('networkidle');
  52 |     expect(await page.screenshot()).toMatchSnapshot('landing.png');
  53 | 
  54 | })
```