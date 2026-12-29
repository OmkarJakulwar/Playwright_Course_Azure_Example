# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment_4_Cross_User_Booking_Access_Denied.spec.js >> Cross-user booking access is denied
- Location: tests/Assignment_4_Cross_User_Booking_Access_Denied.spec.js:90:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1   | const { test, request, expect } = require('@playwright/test');
  2   | 
  3   | const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
  4   | const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api/';
  5   | 
  6   | let token;
  7   | let event_id;
  8   | let yahooBookingId;
  9   | 
  10  | const YAHOO_USER = {
  11  |   email: 'ayahoo@yahoo.com',
  12  |   password: 'Yahoo@1234',
  13  | };
  14  | 
  15  | const GMAIL_USER = {
  16  |   email: 'bgmail@gmail.com',
  17  |   password: 'Gmail@1234',
  18  | };
  19  | 
  20  | // Step 1 — Login via API and extract token
  21  | async function getLoginToken(apiContext, login_Payload) {
  22  |   const login_response = await apiContext.post(`${API_URL}/auth/login`, {
  23  |     data: login_Payload,
  24  |   });
  25  |   expect(login_response.ok()).toBeTruthy();
  26  | 
  27  |   const login_response_JSON = await login_response.json();
  28  |   token = login_response_JSON.token;
  29  |   console.log("Your Login Token is: ", token);
  30  |   return token;
  31  | }
  32  | 
  33  | // Step 2 — Fetch events via API to get a valid event ID
  34  | async function getEvents(apiContext) {
  35  |   const event_response = await apiContext.get(`${API_URL}/events`, {
  36  |     headers: {
  37  |       Authorization: `Bearer ${token}`,
  38  |     },
  39  |   });
  40  |   expect(event_response.ok()).toBeTruthy();
  41  | 
  42  |   const event_response_JSON = await event_response.json();
  43  |   event_id = event_response_JSON.data[0].id;
  44  |   console.log("Your Event Id is: ",event_id);
  45  |   return event_id;
  46  | }
  47  | 
  48  | // Step 3 — Create a booking via API as Yahoo user
  49  | async function createBooking(apiContext) {
  50  |   const booking_Payload = {
  51  |     eventId: event_id,
  52  |     customerName: 'Yahoo User',
  53  |     customerEmail: YAHOO_USER.email,
  54  |     customerPhone: '9876543215',
  55  |     quantity: 1,
  56  |   };
  57  | 
  58  |   const booking_response = await apiContext.post(`${API_URL}/bookings`, {
  59  |     data: booking_Payload,
  60  |     headers: {
  61  |       Authorization: `Bearer ${token}`,
  62  |       'Content-Type': 'application/json',
  63  |     },
  64  |   });
> 65  |   expect(booking_response.ok()).toBeTruthy();
      |                                 ^ Error: expect(received).toBeTruthy()
  66  | 
  67  |   const booking_response_JSON = await booking_response.json();
  68  |   yahooBookingId = booking_response_JSON.data.id;
  69  |   console.log("Your Booking Id is: ",yahooBookingId);
  70  |   return yahooBookingId;
  71  | }
  72  | 
  73  | // Step 4 Helper — Login via Browser UI
  74  | async function loginAs(page, user) {
  75  |   await page.goto(`${BASE_URL}/login`);
  76  |   await page.getByLabel(/email/i).fill(user.email);
  77  |   await page.getByLabel(/password/i).fill(user.password);
  78  |   await page.getByRole('button', { name: /sign in|login/i }).click();
  79  |   await page.waitForURL((url) => !url.pathname.includes('/login'));
  80  | }
  81  | 
  82  | test.beforeAll(async () => {
  83  |   const apiContext = await request.newContext();
  84  |   await getLoginToken(apiContext, YAHOO_USER);
  85  |   await getEvents(apiContext);
  86  |   await createBooking(apiContext);
  87  |   await apiContext.dispose();
  88  | });
  89  | 
  90  | test('Cross-user booking access is denied', async ({ page }) => {
  91  |   // Step 4 — Login as Gmail user via browser UI
  92  |   await loginAs(page, GMAIL_USER);
  93  | 
  94  |   // Step 5 — Navigate to Yahoo's booking URL as Gmail user
  95  |   await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, {
  96  |     waitUntil: 'networkidle',
  97  |   });
  98  | 
  99  |   await expect(page.getByText('Access Denied')).toBeVisible();
  100 |   await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();
  101 | 
  102 | });
  103 | 
```