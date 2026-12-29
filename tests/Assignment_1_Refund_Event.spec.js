const {test, expect} = require('@playwright/test');


// Step 1: Create a reusable login
async function login(page, username, password) {
    
    // Implementation for login function
    await page.goto("/login");
    await page.getByPlaceholder('you@email.com').fill(username);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();

    await page.getByTestId("nav-bookings").click();
}

test("@WEB Single ticket booking is eligible for refund", async ({page}) => {
    // Step 1 
    await login(page, 'omkarjakulwar95@gmail.com', 'Learning@1234');

    // Step 2
    await page.getByTestId("nav-events").click();

    const eventCards = page.locator("[data-testid='event-card']");
    console.log("Number of event cards: " + await eventCards.count());
    await expect(eventCards.first()).toBeVisible();
    eventCards.first().getByTestId('book-now-btn').click();
    await page.getByPlaceholder("Your full name").fill("Omkar Jakulwar");
    await page.getByPlaceholder("you@email.com").fill("omkarjakulwar95@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("+91 8308475678");
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    // Step 3
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await page.waitForURL('/bookings');
    await expect(page).toHaveURL('/bookings');
    await page.getByRole('button', { name: 'View Details' }).first().click();
    await expect(page.getByText("Booking Information")).toBeVisible();

    // Step 4
    const bookingId = await page.locator("span.font-mono").nth(1).textContent();
    console.log("Booking ID: " + bookingId);

    const eventTitle = await page.locator('span').filter({ hasText: 'Dilli Diwali Mela' }).textContent();
    console.log("Event Title: " + eventTitle);
    expect(bookingId.charAt(0)).toBe(eventTitle.charAt(0));

    // Step 5
    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    await expect(page.locator("#refund-spinner")).toBeVisible();
    await expect(page.locator("#refund-spinner")).not.toBeVisible({timeout: 6000});

    // Step 6
    const refundResult = page.locator("#refund-result");
    await expect(refundResult).toBeVisible();
    await expect(refundResult.locator("strong")).toHaveText("Eligible for refund.");
    await expect(refundResult.locator("span")).toContainText("Single-ticket bookings qualify for a full refund.");

})

test("Group ticket booking is not eligible for refund", async ({page}) => {
    // Step 1 - 2
    // Step 1 
    await login(page, 'omkarjakulwar95@gmail.com', 'Learning@1234');

    // Step 2
    await page.getByTestId("nav-events").click();

    const eventCards = page.locator("[data-testid='event-card']");
    console.log("Number of event cards: " + await eventCards.count());
    await expect(eventCards.first()).toBeVisible();
    eventCards.first().getByTestId('book-now-btn').click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByPlaceholder("Your full name").fill("Omkar Jakulwar");
    await page.getByPlaceholder("you@email.com").fill("omkarjakulwar95@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("+91 8308475678");
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    // Step 3 - 5 
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await page.waitForURL('/bookings');
    await expect(page).toHaveURL('/bookings');
    await page.getByRole('button', { name: 'View Details' }).first().click();
    await expect(page.getByText("Booking Information")).toBeVisible();

    // Step 4
    const bookingId = await page.locator("span.font-mono").nth(1).textContent();
    console.log("Booking ID: " + bookingId);

    const eventTitle = await page.locator('span').filter({ hasText: 'Dilli Diwali Mela' }).textContent();
    console.log("Event Title: " + eventTitle);
    expect(bookingId.charAt(0)).toBe(eventTitle.charAt(0));

    // Step 5
    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    await expect(page.locator("#refund-spinner")).toBeVisible();
    await expect(page.locator("#refund-spinner")).not.toBeVisible({timeout: 6000});

    await expect(page.locator("#refund-result")).toBeVisible();
    await expect(page.locator("#refund-result").locator("strong")).toHaveText("Not eligible for refund.");
    await expect(page.locator("#refund-result").locator("span")).toContainText("Group bookings (3 tickets) are non-refundable.");

})