const { test, request, expect } = require('@playwright/test');

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api/';

let token;
let event_id;
let yahooBookingId;

const YAHOO_USER = {
  email: 'ayahoo@yahoo.com',
  password: 'Yahoo@1234',
};

const GMAIL_USER = {
  email: 'bgmail@gmail.com',
  password: 'Gmail@1234',
};

// Step 1 — Login via API and extract token
async function getLoginToken(apiContext, login_Payload) {
  const login_response = await apiContext.post(`${API_URL}/auth/login`, {
    data: login_Payload,
  });
  expect(login_response.ok()).toBeTruthy();

  const login_response_JSON = await login_response.json();
  token = login_response_JSON.token;
  console.log("Your Login Token is: ", token);
  return token;
}

// Step 2 — Fetch events via API to get a valid event ID
async function getEvents(apiContext) {
  const event_response = await apiContext.get(`${API_URL}/events`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  expect(event_response.ok()).toBeTruthy();

  const event_response_JSON = await event_response.json();
  event_id = event_response_JSON.data[0].id;
  console.log("Your Event Id is: ",event_id);
  return event_id;
}

// Step 3 — Create a booking via API as Yahoo user
async function createBooking(apiContext) {
  const booking_Payload = {
    eventId: event_id,
    customerName: 'Yahoo User',
    customerEmail: YAHOO_USER.email,
    customerPhone: '9876543215',
    quantity: 1,
  };

  const booking_response = await apiContext.post(`${API_URL}/bookings`, {
    data: booking_Payload,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  expect(booking_response.ok()).toBeTruthy();

  const booking_response_JSON = await booking_response.json();
  yahooBookingId = booking_response_JSON.data.id;
  console.log("Your Booking Id is: ",yahooBookingId);
  return yahooBookingId;
}

// Step 4 Helper — Login via Browser UI
async function loginAs(page, user) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByLabel(/email/i).fill(user.email);
  await page.getByLabel(/password/i).fill(user.password);
  await page.getByRole('button', { name: /sign in|login/i }).click();
  await page.waitForURL((url) => !url.pathname.includes('/login'));
}

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  await getLoginToken(apiContext, YAHOO_USER);
  await getEvents(apiContext);
  await createBooking(apiContext);
  await apiContext.dispose();
});

test('Cross-user booking access is denied', async ({ page }) => {
  // Step 4 — Login as Gmail user via browser UI
  await loginAs(page, GMAIL_USER);

  // Step 5 — Navigate to Yahoo's booking URL as Gmail user
  await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, {
    waitUntil: 'networkidle',
  });

  await expect(page.getByText('Access Denied')).toBeVisible();
  await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();

});
