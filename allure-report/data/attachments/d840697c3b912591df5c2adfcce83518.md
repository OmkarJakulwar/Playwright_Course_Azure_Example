# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment_1_Refund_Event.spec.js >> Group ticket booking is not eligible for refund
- Location: tests/Assignment_1_Refund_Event.spec.js:61:1

# Error details

```
Test timeout of 40000ms exceeded.
```

```
Error: locator.click: Test timeout of 40000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: '+' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [active] [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "omkarjakulwar95@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e24]:
        - heading "Upcoming Events" [level=1] [ref=e25]
        - paragraph [ref=e26]: Find your next unforgettable experience
      - generic [ref=e28]:
        - textbox "Search events, venues…" [ref=e30]
        - combobox [ref=e32] [cursor=pointer]:
          - option "All Categories" [selected]
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
      - generic [ref=e38]:
        - text: Your sandbox holds up to
        - strong [ref=e39]: 9 bookings
        - text: and you can create up to
        - strong [ref=e40]: 6 custom events
        - text: . When either limit is reached, the oldest entry is automatically replaced.
      - generic [ref=e41]:
        - article [ref=e42]:
          - generic [ref=e43]:
            - img "Dilli Diwali Mela" [ref=e44]
            - generic [ref=e45]: Festival
            - generic [ref=e47]: Featured
            - generic [ref=e48]: SOLD OUT
          - generic [ref=e50]:
            - link [ref=e51] [cursor=pointer]:
              - /url: /events/285
              - heading "Dilli Diwali Mela" [level=3] [ref=e52]
            - generic [ref=e53]:
              - generic [ref=e54]: Tue, 20 Oct
              - generic [ref=e58]: Pragati Maidan Exhibition Grounds, Delhi
            - generic [ref=e62]:
              - generic [ref=e63]:
                - paragraph [ref=e64]: $300
                - text: SOLD OUT
              - link "Sold Out" [disabled]:
                - /url: /events/285
        - article [ref=e65]:
          - generic [ref=e66]:
            - img "Hollywood Monsoon Night — Los Angeles" [ref=e67]
            - generic [ref=e68]: Concert
            - generic [ref=e70]: Featured
          - generic [ref=e71]:
            - link [ref=e72] [cursor=pointer]:
              - /url: /events/284
              - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=e73]
            - generic [ref=e74]:
              - generic [ref=e75]: Sat, 11 Jul
              - generic [ref=e79]: Dome, NSCI SVP Stadium, Worli, Los Angeles
            - generic [ref=e83]:
              - generic [ref=e84]:
                - paragraph [ref=e85]: $2,500
                - generic [ref=e86]: 1548 seats available
              - link "Book Now" [ref=e87] [cursor=pointer]:
                - /url: /events/284
        - article [ref=e88]:
          - generic [ref=e89]:
            - img "World Tech Summit" [ref=e90]
            - generic [ref=e91]: Conference
            - generic [ref=e93]: Featured
          - generic [ref=e94]:
            - link [ref=e95] [cursor=pointer]:
              - /url: /events/283
              - heading "World Tech Summit" [level=3] [ref=e96]
            - generic [ref=e97]:
              - generic [ref=e98]: Sat, 18 Apr
              - generic [ref=e102]: Hyderabad, Hitech city, Hyderabad
            - generic [ref=e106]:
              - generic [ref=e107]:
                - paragraph [ref=e108]: $1,500
                - generic [ref=e109]: 8 seats left!
              - link "Book Now" [ref=e110] [cursor=pointer]:
                - /url: /events/283
        - article [ref=e111]:
          - generic [ref=e112]: Conference
          - generic [ref=e118]:
            - link [ref=e119] [cursor=pointer]:
              - /url: /events/63434
              - heading "Diwali Event 1795315464325" [level=3] [ref=e120]
            - generic [ref=e121]:
              - generic [ref=e122]: Sun, 6 Dec
              - generic [ref=e126]: Santry Village, Dublin City
            - generic [ref=e130]:
              - generic [ref=e131]:
                - paragraph [ref=e132]: $100
                - generic [ref=e133]: 49 seats available
              - link "Book Now" [ref=e134] [cursor=pointer]:
                - /url: /events/63434
        - article [ref=e135]:
          - generic [ref=e136]: Conference
          - generic [ref=e142]:
            - link [ref=e143] [cursor=pointer]:
              - /url: /events/63433
              - heading "Diwali Event 1795315404912" [level=3] [ref=e144]
            - generic [ref=e145]:
              - generic [ref=e146]: Sun, 6 Dec
              - generic [ref=e150]: Santry Village, Dublin City
            - generic [ref=e154]:
              - generic [ref=e155]:
                - paragraph [ref=e156]: $100
                - generic [ref=e157]: 49 seats available
              - link "Book Now" [ref=e158] [cursor=pointer]:
                - /url: /events/63433
        - article [ref=e159]:
          - generic [ref=e160]: Conference
          - generic [ref=e166]:
            - link [ref=e167] [cursor=pointer]:
              - /url: /events/63432
              - heading "Diwali Event 1795315317161" [level=3] [ref=e168]
            - generic [ref=e169]:
              - generic [ref=e170]: Sun, 6 Dec
              - generic [ref=e174]: Santry Village, Dublin City
            - generic [ref=e178]:
              - generic [ref=e179]:
                - paragraph [ref=e180]: $100
                - generic [ref=e181]: 49 seats available
              - link "Book Now" [ref=e182] [cursor=pointer]:
                - /url: /events/63432
        - article [ref=e183]:
          - generic [ref=e184]: Conference
          - generic [ref=e190]:
            - link [ref=e191] [cursor=pointer]:
              - /url: /events/44683
              - heading "Tech Summit 2026" [level=3] [ref=e192]
            - generic [ref=e193]:
              - generic [ref=e194]: Tue, 15 Dec
              - generic [ref=e198]: Pune International Centre, Pune
            - generic [ref=e202]:
              - generic [ref=e203]:
                - paragraph [ref=e204]: $1,600
                - generic [ref=e205]: 600 seats available
              - link "Book Now" [ref=e206] [cursor=pointer]:
                - /url: /events/44683
        - article [ref=e207]:
          - generic [ref=e208]: Conference
          - generic [ref=e214]:
            - link [ref=e215] [cursor=pointer]:
              - /url: /events/44681
              - heading "xyz" [level=3] [ref=e216]
            - generic [ref=e217]:
              - generic [ref=e218]: Sat, 14 Nov
              - generic [ref=e222]: Banglore, Banglore
            - generic [ref=e226]:
              - generic [ref=e227]:
                - paragraph [ref=e228]: $140
                - generic [ref=e229]: 600 seats available
              - link "Book Now" [ref=e230] [cursor=pointer]:
                - /url: /events/44681
        - article [ref=e231]:
          - generic [ref=e232]: Conference
          - generic [ref=e238]:
            - link [ref=e239] [cursor=pointer]:
              - /url: /events/31282
              - heading "Diwali Event 1793727907452" [level=3] [ref=e240]
            - generic [ref=e241]:
              - generic [ref=e242]: Fri, 6 Nov
              - generic [ref=e246]: Santry Village, Dublin City
            - generic [ref=e250]:
              - generic [ref=e251]:
                - paragraph [ref=e252]: $100
                - generic [ref=e253]: 50 seats available
              - link "Book Now" [ref=e254] [cursor=pointer]:
                - /url: /events/31282
      - link [ref=e256] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=e257]
  - contentinfo [ref=e260]:
    - generic [ref=e261]:
      - generic [ref=e262]:
        - generic [ref=e263]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e264]
          - paragraph [ref=e265]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e266]:
          - heading "Popular Courses" [level=3] [ref=e267]
          - list [ref=e268]:
            - listitem [ref=e269]:
              - link "Selenium WebDriver with Java" [ref=e270] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e271]:
              - link "Playwright with JavaScript" [ref=e272] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e273]:
              - link "RestAssured API Testing" [ref=e274] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e275]:
              - link "Cypress End-to-End Testing" [ref=e276] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e277]:
              - link "Appium Mobile Testing" [ref=e278] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e279]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e280]
          - paragraph [ref=e281]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e282] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e283]:
          - heading "EventHub Practice App" [level=3] [ref=e284]
          - list [ref=e285]:
            - listitem [ref=e286]:
              - link "Browse Events" [ref=e287] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e288]:
              - link "My Bookings" [ref=e289] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e290]:
              - link "Manage Events" [ref=e291] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e292]:
              - link "API Documentation" [ref=e293] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e294]:
        - paragraph [ref=e295]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e296]:
          - link "rahulshettyacademy.com →" [ref=e297] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e298] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e299]
```

# Test source

```ts
  1   | const {test, expect} = require('@playwright/test');
  2   | 
  3   | 
  4   | // Step 1: Create a reusable login
  5   | async function login(page, username, password) {
  6   |     
  7   |     // Implementation for login function
  8   |     await page.goto("/login");
  9   |     await page.getByPlaceholder('you@email.com').fill(username);
  10  |     await page.getByRole('textbox', { name: 'Password' }).fill(password);
  11  |     await page.getByRole('button', { name: 'Sign In' }).click();
  12  |     await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
  13  | 
  14  |     await page.getByTestId("nav-bookings").click();
  15  | }
  16  | 
  17  | test("@WEB Single ticket booking is eligible for refund", async ({page}) => {
  18  |     // Step 1 
  19  |     await login(page, 'omkarjakulwar95@gmail.com', 'Learning@1234');
  20  | 
  21  |     // Step 2
  22  |     await page.getByTestId("nav-events").click();
  23  | 
  24  |     const eventCards = page.locator("[data-testid='event-card']");
  25  |     console.log("Number of event cards: " + await eventCards.count());
  26  |     await expect(eventCards.first()).toBeVisible();
  27  |     eventCards.first().getByTestId('book-now-btn').click();
  28  |     await page.getByPlaceholder("Your full name").fill("Omkar Jakulwar");
  29  |     await page.getByPlaceholder("you@email.com").fill("omkarjakulwar95@gmail.com");
  30  |     await page.getByPlaceholder("+91 98765 43210").fill("+91 8308475678");
  31  |     await page.getByRole('button', { name: 'Confirm Booking' }).click();
  32  | 
  33  |     // Step 3
  34  |     await page.getByRole('button', { name: 'View My Bookings' }).click();
  35  |     await page.waitForURL('/bookings');
  36  |     await expect(page).toHaveURL('/bookings');
  37  |     await page.getByRole('button', { name: 'View Details' }).first().click();
  38  |     await expect(page.getByText("Booking Information")).toBeVisible();
  39  | 
  40  |     // Step 4
  41  |     const bookingId = await page.locator("span.font-mono").nth(1).textContent();
  42  |     console.log("Booking ID: " + bookingId);
  43  | 
  44  |     const eventTitle = await page.locator('span').filter({ hasText: 'Dilli Diwali Mela' }).textContent();
  45  |     console.log("Event Title: " + eventTitle);
  46  |     expect(bookingId.charAt(0)).toBe(eventTitle.charAt(0));
  47  | 
  48  |     // Step 5
  49  |     await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
  50  |     await expect(page.locator("#refund-spinner")).toBeVisible();
  51  |     await expect(page.locator("#refund-spinner")).not.toBeVisible({timeout: 6000});
  52  | 
  53  |     // Step 6
  54  |     const refundResult = page.locator("#refund-result");
  55  |     await expect(refundResult).toBeVisible();
  56  |     await expect(refundResult.locator("strong")).toHaveText("Eligible for refund.");
  57  |     await expect(refundResult.locator("span")).toContainText("Single-ticket bookings qualify for a full refund.");
  58  | 
  59  | })
  60  | 
  61  | test("Group ticket booking is not eligible for refund", async ({page}) => {
  62  |     // Step 1 - 2
  63  |     // Step 1 
  64  |     await login(page, 'omkarjakulwar95@gmail.com', 'Learning@1234');
  65  | 
  66  |     // Step 2
  67  |     await page.getByTestId("nav-events").click();
  68  | 
  69  |     const eventCards = page.locator("[data-testid='event-card']");
  70  |     console.log("Number of event cards: " + await eventCards.count());
  71  |     await expect(eventCards.first()).toBeVisible();
  72  |     eventCards.first().getByTestId('book-now-btn').click();
> 73  |     await page.getByRole('button', { name: '+' }).click();
      |                                                   ^ Error: locator.click: Test timeout of 40000ms exceeded.
  74  |     await page.getByRole('button', { name: '+' }).click();
  75  |     await page.getByPlaceholder("Your full name").fill("Omkar Jakulwar");
  76  |     await page.getByPlaceholder("you@email.com").fill("omkarjakulwar95@gmail.com");
  77  |     await page.getByPlaceholder("+91 98765 43210").fill("+91 8308475678");
  78  |     await page.getByRole('button', { name: 'Confirm Booking' }).click();
  79  | 
  80  |     // Step 3 - 5 
  81  |     await page.getByRole('button', { name: 'View My Bookings' }).click();
  82  |     await page.waitForURL('/bookings');
  83  |     await expect(page).toHaveURL('/bookings');
  84  |     await page.getByRole('button', { name: 'View Details' }).first().click();
  85  |     await expect(page.getByText("Booking Information")).toBeVisible();
  86  | 
  87  |     // Step 4
  88  |     const bookingId = await page.locator("span.font-mono").nth(1).textContent();
  89  |     console.log("Booking ID: " + bookingId);
  90  | 
  91  |     const eventTitle = await page.locator('span').filter({ hasText: 'Dilli Diwali Mela' }).textContent();
  92  |     console.log("Event Title: " + eventTitle);
  93  |     expect(bookingId.charAt(0)).toBe(eventTitle.charAt(0));
  94  | 
  95  |     // Step 5
  96  |     await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
  97  |     await expect(page.locator("#refund-spinner")).toBeVisible();
  98  |     await expect(page.locator("#refund-spinner")).not.toBeVisible({timeout: 6000});
  99  | 
  100 |     await expect(page.locator("#refund-result")).toBeVisible();
  101 |     await expect(page.locator("#refund-result").locator("strong")).toHaveText("Not eligible for refund.");
  102 |     await expect(page.locator("#refund-result").locator("span")).toContainText("Group bookings (3 tickets) are non-refundable.");
  103 | 
  104 | })
```