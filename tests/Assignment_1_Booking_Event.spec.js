const {test, expect, Locator} = require('@playwright/test');

// Step 1: Create a reusable login function that takes in the page object, username, and password as parameters. This function will perform the login steps and assert that the user is successfully logged in.
async function login(page, username, password) {
    
    // Implementation for login function
    await page.goto("/login");
    await page.getByPlaceholder('you@email.com').fill(username);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

async function getSeatCount(eventCard) {
    const seatText = await eventCard.getByText(/seat/i).first().innerText();
    const match = seatText.match(/\d+/);
    if (!match) throw new Error(`Could not parse seat count from: "${seatText}"`);
    return parseInt(match[0], 10);
}

test('@WEB Login test', async ({page}) => {
    await login(page, 'omkarjakulwar95@gmail.com', 'Learning@1234');
    // Step 2
    await page.goto("/admin/events");

    const eventTitle = "Diwali Event " + Date.now();
    await page.locator("#event-title-input").fill(eventTitle);
    await page.locator("#admin-event-form textarea").fill("This is a test event description.");
    await page.locator("#city").fill("Dublin City");
    await page.locator("#venue").fill("Santry Village");
    await page.locator("input[type='datetime-local']").fill("2026-12-06T01:54");
    await page.getByPlaceholder("0.00").fill("100");
    await page.getByPlaceholder("e.g. 500").fill("50");
    await page.getByRole('button', { name: '+ Add Event' }).click();
    await expect(page.getByText("Event created!")).toBeVisible();
    
    // Step 3
    await page.getByTestId("nav-events").click();

    const eventCards = page.locator("[data-testid='event-card']");
    console.log("Number of event cards: " + await eventCards.count());
    await expect(eventCards.first()).toBeVisible();

    const eventCard =  eventCards.filter({ hasText: eventTitle });
    console.log(eventCard);
    await expect(eventCard).toBeVisible({timeout: 5000});

    const seatBCount = await getSeatCount(eventCard);
    console.log("Seats before booking: " + seatBCount);

    // Step 4
    await eventCard.getByTestId('book-now-btn').click();

    // Step 5
    await expect(page.locator(".gap-3 span.ticket-count")).toHaveText("1");

    // Step 6
    await page.getByPlaceholder("Your full name").fill("Omkar Jakulwar");
    await page.getByPlaceholder("you@email.com").fill("omkarjakulwar95@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("+91 8308475678");
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    await expect(page.locator(".booking-ref")).toBeVisible();
    const bookingRef = await page.locator(".booking-ref").innerText();
    console.log("Booking reference: " + bookingRef);

    // Step 7
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await page.waitForURL('/bookings');
    await expect(page).toHaveURL('/bookings');

    const bookingCards = page.locator("#booking-card");
    await expect(bookingCards.first()).toBeVisible();
    const bookingCard = bookingCards.filter({ hasText: bookingRef });
    await expect(bookingCard).toBeVisible({timeout: 5000});

    await expect(bookingCard.getByText(eventTitle)).toBeVisible();

    // Step 8
    await page.locator("#nav-events").click();
    await expect(eventCards.first()).toBeVisible();
    await expect(eventCard).toBeVisible({timeout: 5000});

    await expect.poll(() => getSeatCount(eventCard), { timeout: 7000 }).toBe(seatBCount - 1);
    const seatACount = await getSeatCount(eventCard);
    console.log("Seats after booking: " + seatACount);
});

