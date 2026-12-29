const { After, Before, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber')
const playwright = require('@playwright/test');
const { PageObjectManager } = require('../../PageObject/PageObjectManager');

// Synchronous
Before({tags: '@Regression'}, async function () {
    const browser = await playwright.chromium.launch({
        headless: false,
    });
    const context = await browser.newContext();
    // Create a new page in the browser context.
    this.page = await context.newPage();
    this.pageObjectManager = new PageObjectManager(this.page);
})

BeforeStep({ tags: '@foo' }, function () {
    // This hook will be executed before all steps in a scenario with tag @foo
})

AfterStep(async function ({ result }) {
    // This hook will be executed after all steps, and take a screenshot on step failure
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshot_1.png' });
    }
})

// Asynchronous Promise
After(function () {
    // Assuming this.driver is a selenium webdriver
    console.log("closing the browser");
})

