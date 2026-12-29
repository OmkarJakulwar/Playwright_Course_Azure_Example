# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment_1_Booking_Event.spec.js >> @WEB Login test
- Location: tests/Assignment_1_Booking_Event.spec.js:21:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Event created!')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Event created!') with timeout 5000ms
  - waiting for getByText('Event created!')

```

```yaml
- navigation:
  - link "EventHub":
    - /url: /
    - img
    - text: EventHub
  - link "Home":
    - /url: /
  - link "Events":
    - /url: /events
  - link "My Bookings":
    - /url: /bookings
  - link "API Docs":
    - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - button "Admin":
    - text: Admin
    - img
  - text: omkarjakulwar95@gmail.com
  - button "Logout"
- main:
  - heading "+ New Event" [level=2]
  - img
  - text: You can add up to
  - strong: 6 events
  - text: . Once the limit is reached, your oldest event is automatically replaced when you add a new one. Title*
  - textbox "Title*":
    - /placeholder: Event title
    - text: Diwali Event 1795314096294
  - text: Description
  - textbox "Describe the event…": This is a test event description.
  - text: Category*
  - combobox "Category*":
    - option "Conference" [selected]
    - option "Concert"
    - option "Sports"
    - option "Workshop"
    - option "Festival"
  - text: City*
  - textbox "City*":
    - /placeholder: e.g. Bangalore
    - text: Dublin City
  - text: Venue*
  - textbox "Venue*":
    - /placeholder: Venue name & address
    - text: Santry Village
  - text: Event Date & Time*
  - textbox "Event Date & Time*": 2026-11-06T01:54
  - paragraph: Must be a future date
  - text: Price ($)*
  - spinbutton "Price ($)*": "100"
  - text: Total Seats*
  - spinbutton "Total Seats*": "50"
  - text: Image URL (optional)
  - textbox "Image URL (optional)":
    - /placeholder: https://…
  - button "+ Add Event"
  - heading "All Events" [level=2]
  - text: 6 total
  - table:
    - rowgroup:
      - row "Title Category City Date Price Seats Actions":
        - columnheader "Title"
        - columnheader "Category"
        - columnheader "City"
        - columnheader "Date"
        - columnheader "Price"
        - columnheader "Seats"
        - columnheader "Actions"
    - rowgroup:
      - row "Dilli Diwali Mela Featured Festival Delhi 20 Oct 2026 $300 0/10000 Read-only":
        - cell "Dilli Diwali Mela Featured"
        - cell "Festival"
        - cell "Delhi"
        - cell "20 Oct 2026"
        - cell "$300"
        - cell "0/10000"
        - cell "Read-only"
      - row "Hollywood Monsoon Night — Los Angeles Featured Concert Los Angeles 11 Jul 2026 $2,500 1548/3000 Read-only":
        - cell "Hollywood Monsoon Night — Los Angeles Featured"
        - cell "Concert"
        - cell "Los Angeles"
        - cell "11 Jul 2026"
        - cell "$2,500"
        - cell "1548/3000"
        - cell "Read-only"
      - row "World Tech Summit Featured Conference Hyderabad 18 Apr 2026 $1,500 8/500 Read-only":
        - cell "World Tech Summit Featured"
        - cell "Conference"
        - cell "Hyderabad"
        - cell "18 Apr 2026"
        - cell "$1,500"
        - cell "8/500"
        - cell "Read-only"
      - row "Tech Summit 2026 Conference Pune 15 Dec 2026 $1,600 600/600 Edit Delete":
        - cell "Tech Summit 2026"
        - cell "Conference"
        - cell "Pune"
        - cell "15 Dec 2026"
        - cell "$1,600"
        - cell "600/600"
        - cell "Edit Delete":
          - button "Edit"
          - button "Delete"
      - row "xyz Conference Banglore 14 Nov 2026 $140 600/600 Edit Delete":
        - cell "xyz"
        - cell "Conference"
        - cell "Banglore"
        - cell "14 Nov 2026"
        - cell "$140"
        - cell "600/600"
        - cell "Edit Delete":
          - button "Edit"
          - button "Delete"
      - row "Diwali Event 1793727907452 Conference Dublin City 6 Nov 2026 $100 50/50 Edit Delete":
        - cell "Diwali Event 1793727907452"
        - cell "Conference"
        - cell "Dublin City"
        - cell "6 Nov 2026"
        - cell "$100"
        - cell "50/50"
        - cell "Edit Delete":
          - button "Edit"
          - button "Delete"
- contentinfo:
  - heading "Rahul Shetty Academy" [level=3]
  - paragraph: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
  - heading "Popular Courses" [level=3]
  - list:
    - listitem:
      - link "Selenium WebDriver with Java":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Playwright with JavaScript":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "RestAssured API Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Cypress End-to-End Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Appium Mobile Testing":
        - /url: https://rahulshettyacademy.com
  - heading "QA Job Hiring Platform" [level=3]
  - paragraph: Get hired faster — take skill assessments trusted by top QA employers worldwide.
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
  - heading "EventHub Practice App" [level=3]
  - list:
    - listitem:
      - link "Browse Events":
        - /url: /events
    - listitem:
      - link "My Bookings":
        - /url: /bookings
    - listitem:
      - link "Manage Events":
        - /url: /admin/events
    - listitem:
      - link "API Documentation":
        - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - paragraph: © 2026 Rahul Shetty Academy. All rights reserved.
  - link "rahulshettyacademy.com →":
    - /url: https://rahulshettyacademy.com
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
- alert
```

# Test source

```ts
  1  | const {test, expect, Locator} = require('@playwright/test');
  2  | 
  3  | // Step 1: Create a reusable login function that takes in the page object, username, and password as parameters. This function will perform the login steps and assert that the user is successfully logged in.
  4  | async function login(page, username, password) {
  5  |     
  6  |     // Implementation for login function
  7  |     await page.goto("/login");
  8  |     await page.getByPlaceholder('you@email.com').fill(username);
  9  |     await page.getByRole('textbox', { name: 'Password' }).fill(password);
  10 |     await page.getByRole('button', { name: 'Sign In' }).click();
  11 |     await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
  12 | }
  13 | 
  14 | async function getSeatCount(eventCard) {
  15 |     const seatText = await eventCard.getByText(/seat/i).first().innerText();
  16 |     const match = seatText.match(/\d+/);
  17 |     if (!match) throw new Error(`Could not parse seat count from: "${seatText}"`);
  18 |     return parseInt(match[0], 10);
  19 | }
  20 | 
  21 | test('@WEB Login test', async ({page}) => {
  22 |     await login(page, 'omkarjakulwar95@gmail.com', 'Learning@1234');
  23 |     // Step 2
  24 |     await page.goto("/admin/events");
  25 | 
  26 |     const eventTitle = "Diwali Event " + Date.now();
  27 |     await page.locator("#event-title-input").fill(eventTitle);
  28 |     await page.locator("#admin-event-form textarea").fill("This is a test event description.");
  29 |     await page.locator("#city").fill("Dublin City");
  30 |     await page.locator("#venue").fill("Santry Village");
  31 |     await page.locator("input[type='datetime-local']").fill("2026-11-06T01:54");
  32 |     await page.getByPlaceholder("0.00").fill("100");
  33 |     await page.getByPlaceholder("e.g. 500").fill("50");
  34 |     await page.getByRole('button', { name: '+ Add Event' }).click();
> 35 |     await expect(page.getByText("Event created!")).toBeVisible();
     |                                                    ^ Error: expect(locator).toBeVisible() failed
  36 |     
  37 |     // Step 3
  38 |     await page.getByTestId("nav-events").click();
  39 | 
  40 |     const eventCards = page.locator("[data-testid='event-card']");
  41 |     console.log("Number of event cards: " + await eventCards.count());
  42 |     await expect(eventCards.first()).toBeVisible();
  43 | 
  44 |     const eventCard =  eventCards.filter({ hasText: eventTitle });
  45 |     console.log(eventCard);
  46 |     await expect(eventCard).toBeVisible({timeout: 5000});
  47 | 
  48 |     const seatBCount = await getSeatCount(eventCard);
  49 |     console.log("Seats before booking: " + seatBCount);
  50 | 
  51 |     // Step 4
  52 |     await eventCard.getByTestId('book-now-btn').click();
  53 | 
  54 |     // Step 5
  55 |     await expect(page.locator(".gap-3 span.ticket-count")).toHaveText("1");
  56 | 
  57 |     // Step 6
  58 |     await page.getByPlaceholder("Your full name").fill("Omkar Jakulwar");
  59 |     await page.getByPlaceholder("you@email.com").fill("omkarjakulwar95@gmail.com");
  60 |     await page.getByPlaceholder("+91 98765 43210").fill("+91 8308475678");
  61 |     await page.getByRole('button', { name: 'Confirm Booking' }).click();
  62 | 
  63 |     await expect(page.locator(".booking-ref")).toBeVisible();
  64 |     const bookingRef = await page.locator(".booking-ref").innerText();
  65 |     console.log("Booking reference: " + bookingRef);
  66 | 
  67 |     // Step 7
  68 |     await page.getByRole('button', { name: 'View My Bookings' }).click();
  69 |     await page.waitForURL('/bookings');
  70 |     await expect(page).toHaveURL('/bookings');
  71 | 
  72 |     const bookingCards = page.locator("#booking-card");
  73 |     await expect(bookingCards.first()).toBeVisible();
  74 |     const bookingCard = bookingCards.filter({ hasText: bookingRef });
  75 |     await expect(bookingCard).toBeVisible({timeout: 5000});
  76 | 
  77 |     await expect(bookingCard.getByText(eventTitle)).toBeVisible();
  78 | 
  79 |     // Step 8
  80 |     await page.locator("#nav-events").click();
  81 |     await expect(eventCards.first()).toBeVisible();
  82 |     await expect(eventCard).toBeVisible({timeout: 5000});
  83 | 
  84 |     await expect.poll(() => getSeatCount(eventCard), { timeout: 7000 }).toBe(seatBCount - 1);
  85 |     const seatACount = await getSeatCount(eventCard);
  86 |     console.log("Seats after booking: " + seatACount);
  87 | });
  88 | 
  89 | 
```