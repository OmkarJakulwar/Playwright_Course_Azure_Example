const { twoCustomTest } = require('../Utils/Build_Two_Fixture');
const {expect} = require('@playwright/test')

twoCustomTest("authenticate the created event is present on the page", async ({authenticatedPage, createEvent})=>{
    await authenticatedPage.goto("https://eventhub.rahulshettyacademy.com/");
    await expect(authenticatedPage.getByText(createEvent.data.title)).toBeVisible();
})