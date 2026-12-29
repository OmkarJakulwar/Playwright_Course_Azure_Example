const base = require('@playwright/test')
const { request, expect } = require('@playwright/test')
const eventPayload = {
    title: "Tech Summit 2026",
    description: "A premier technology conference.",
    category: "Conference",
    venue: "Pune International Centre",
    city: "Pune",
    eventDate: "2027-01-15T09:00:00.000Z",
    price: 1600,
    totalSeats: 600
}
const login_payload = {
  email: 'omkarjakulwar95@gmail.com',
  password: 'Learning@1234',
};
async function getLoginToken(apiContext) {
    const login_response = await apiContext.post(`https://api.eventhub.rahulshettyacademy.com/api/auth/login`, {
        data: login_payload,
    });
    expect(login_response.ok()).toBeTruthy();

    const login_response_JSON = await login_response.json();
    const token = login_response_JSON.token;
    console.log("Your Login Token is: ", token);
    return token;
}
exports.twoCustomTest = base.test.extend({
    authenticatedPage: async ({ page }, use) => {
        await page.goto("https://eventhub.rahulshettyacademy.com/login");
        await page.locator("#email").fill(login_payload.email);
        await page.locator("#password").fill(login_payload.password);
        await page.locator("#login-btn").click();
        await page.waitForLoadState('networkidle');
        await page.locator("[data-testid='nav-events']").click();
        await use(page);

    },
    createEvent: async ({ }, use) => {
        const apiContext = await request.newContext();
        const token = await getLoginToken(apiContext);
        const newEventResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                data: eventPayload,
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            })
        const newEventResponseJSON = await newEventResponse.json();
        console.log(newEventResponse.status(), newEventResponseJSON);
        console.log(newEventResponseJSON.data.title);
        await use(newEventResponseJSON);
        await apiContext.dispose();
    }

})