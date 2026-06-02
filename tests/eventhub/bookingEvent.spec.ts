//Assignment 1 : Full Booking Flow with Event Creation
import { test, expect, Page, request } from '@playwright/test';

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const LOGIN_REQUEST_URL = "https://api.eventhub.rahulshettyacademy.com/api/auth/login";
const loginPayload = { "email": "aryas@test.com", "password": "Aryas@123" }

//Step 1 — Login
async function login(page: Page) {
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post(LOGIN_REQUEST_URL, { data: loginPayload })
  const loginResponseJson = await loginResponse.json();
  page.addInitScript(value => { window.localStorage.setItem('eventhub_token', value); }, loginResponseJson.token);
  await page.goto(BASE_URL);
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

//Step 2 — Create a new event
test('Event Booking', async ({ page }) => {
  await login(page)
  await page.goto(BASE_URL);
  await page.getByText('Admin').click();
  await page.locator('.absolute.right-0').getByText('Events').click();
  const eventTitle = `Test Event ${Date.now()}`;
  await page.getByLabel('Title').fill(eventTitle);
  await page.getByPlaceholder('Describe the event…').fill('This is a test event created by Playwright');
  const category = page.getByLabel('Category');
  await category.click();
  await category.selectOption('Concert');
  await page.getByLabel('City').fill('Bangalore');
  await page.getByLabel('Venue').fill('VJT Hall');
  await page.getByLabel('Event Date & Time').fill('2027-12-31T10:00');
  await page.getByLabel('Price ($)').fill('150');
  await page.getByLabel('Total Seats').fill('100');
  await page.getByRole('button', { name: '+ Add Event' }).click();
  await expect(page.getByText('Event created!')).toBeVisible();

  //Step 3 — Find the event card and capture seats
  const topMenu = page.locator('.px-4.py-2');
  await topMenu.filter({ hasText: 'Events' }).click();
  const events = page.locator('article');
  await expect(events.first()).toBeVisible();  //Ensure that the events are loaded
  const createdEvent = events.filter({ hasText: eventTitle }).first();
  await expect(createdEvent).toBeVisible({ timeout: 5000 });
  const seatsBeforeBooking = parseInt(await createdEvent.getByText('seat').first().innerText());

  //Step 4 — Start booking
  await createdEvent.getByText('Book Now').click();

  //Step 5 — Fill booking form
  await expect(page.locator('#ticket-count')).toContainText('1');
  await page.getByLabel('Full Name').fill('Arya Stark');
  await page.getByLabel('Email').fill('aryas@test.com');
  await page.getByLabel('Phone Number').fill('1234567890');
  await page.getByText('Confirm Booking').click();
  await expect(page.getByText('Booking confirmed!')).toBeVisible();

  //Step 6 — Verify booking confirmation
  await expect(page.getByText('Booking Confirmed!')).toBeVisible();
  const bookingIdLocator = page.locator('[class="flex items-center justify-between text-sm"] span');
  const bookingRef = await bookingIdLocator.nth(1).innerText();

  //Step 7 — Verify in My Bookings
  await page.getByText('View My Bookings').click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  const bookings = page.locator('[class="space-y-4 mb-8"]');
  await expect(bookings.first()).toBeVisible();
  const myBooking = bookings.filter({ hasText: bookingRef }).first();
  await expect(myBooking.getByText(bookingRef)).toBeVisible();
  await expect(myBooking.getByText(eventTitle)).toBeVisible();

  //Step 8 — Verify seat reduction
  await topMenu.filter({ hasText: 'Events' }).click();
  await expect(events.first()).toBeVisible();  //Ensure that the events are loaded
  await expect(createdEvent).toBeVisible({ timeout: 7000 });

  //Introduced polling to handle the delay in seat count update after booking

  await expect.poll(async () => {
    const seatsAfterBooking = await createdEvent
      .getByText('seat')
      .first()
      .innerText();

    return parseInt(seatsAfterBooking.match(/\d+/)?.[0] || '0');
  },
    {
      timeout: 10000,
    }).toBe(seatsBeforeBooking - 1);
});