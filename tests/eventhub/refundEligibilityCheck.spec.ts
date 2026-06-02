//Assignment: Refund Eligibility Check
import { test, expect, Page } from '@playwright/test';

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const userName = "aryas@test.com";
const password = "Aryas@123";

//Setup
async function loginAndGoToBooking(page: Page) {
    await page.goto(BASE_URL);
    await page.getByLabel('Email').fill(userName);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button').click();
    await expect(page.getByText(userName)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

//Test 1 — Single ticket booking is eligible for refund
test('Single ticket booking is eligible for refund', async ({ page }) => {

    //Step 1 — Login
    //- Call your login helper
    await loginAndGoToBooking(page);

    /*Step 2 — Book first event with 1 ticket (default)
    - Navigate to /events
    - Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
    - Fill Full Name, Email (your email), Phone
    - Click confirm button (.confirm-booking-btn)*/
    const topMenu = page.locator('.px-4.py-2');
    await topMenu.filter({ hasText: 'Events' }).click();
    const events = page.locator('article');
    const ourEvent = events.first();
    await expect(ourEvent).toBeVisible();  //Ensure that the events are loaded
    await ourEvent.getByText('Book Now').click();
    await expect(page.locator('#ticket-count')).toContainText('1');
    await page.getByLabel('Full Name').fill('Arya Stark');
    await page.getByLabel('Email').fill('aryas@test.com');
    await page.getByLabel('Phone Number').fill('1234567890');
    await page.getByText('Confirm Booking').click();
    await expect(page.getByText('Booking confirmed!')).toBeVisible();
    const bookingIdLocator = page.locator('[class="flex items-center justify-between text-sm"] span');
    const bookingRef = await bookingIdLocator.nth(1).innerText()

    /*Step 3 — Navigate to booking detail
    - Click View My Bookings link
    - Assert URL is /bookings
    - Click the first View Details link
    - Assert: text Booking Information is visible on the page*/
    await page.getByText('View My Bookings').click();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    await page.locator('#booking-card').getByText('View Details').first().click();

    //Assert section headers
    const formattedDate = new Date(Date.now()).toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).replace(/^(\w+)\s/, '$1, ');
    await expect(page.getByText('Booking Information')).toBeVisible();
    await expect(page.getByText(formattedDate)).toBeVisible();

    /*Step 4 — Validate booking ref
    - Read booking ref from page
    - Read event title from h1
    - Assert validation : "first character of booking ref equals first character of event title"*/
    const heading = page.locator('h1');
    const eventTitle = await heading.innerText();
    expect(eventTitle[0]).toEqual(bookingRef[0]);  //Assert first character of booking ref equals first character of event title

    /*Step 5 — Check refund eligibility
    - Click the Check Refund Eligibility button
    - Assert: spinner element (#refund-spinner) is immediately visible
    - Assert: spinner is no longer visible within 6 seconds*/
    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    const spinner = page.locator('#refund-spinner');
    await expect(spinner).toBeVisible();
    await expect(spinner).not.toBeVisible({ timeout: 6000 });

    /*Step 6 — Validate result
    - Locate result element by id #refund-result
    - Assert it is visible
    - Assert it contains text Eligible for refund
    - Assert it contains text Single-ticket bookings qualify for a full refund*/
    await expect(page.getByText('Eligible for refund. Single-ticket bookings qualify for a full refund.')).toBeVisible();
});

//Test 2 — Group ticket booking is NOT eligible for refund
test('Group ticket booking is NOT eligible for refund', async ({ page }) => {
    /*Steps 1–2 — Same as Test 1, except after navigating to the event detail page, 
    click the + button twice to increase quantity to 3 before filling the form
    - Locate the increment button with button:has-text("+") and click it twice*/

    //Step 1 — Login
    await loginAndGoToBooking(page);

    //Step 2 — Book first event with 1 ticket (default)
    const topMenu = page.locator('.px-4.py-2');
    await topMenu.filter({ hasText: 'Events' }).click();
    const events = page.locator('article');
    const ourEvent = events.first();
    await expect(ourEvent).toBeVisible();  //Ensure that the events are loaded
    await ourEvent.getByText('Book Now').click();
    await expect(page.locator('#ticket-count')).toContainText('1');
    const incrementButton = page.locator('button:has-text("+")');
    await incrementButton.click();
    await incrementButton.click();
    await expect(page.locator('#ticket-count')).toContainText('3');
    await page.getByLabel('Full Name').fill('Arya Stark');
    await page.getByLabel('Email').fill('aryas@test.com');
    await page.getByLabel('Phone Number').fill('1234567890');
    await page.getByText('Confirm Booking').click();
    await expect(page.getByText('Booking confirmed!')).toBeVisible();
    const bookingIdLocator = page.locator('[class="flex items-center justify-between text-sm"] span');
    const bookingRef = await bookingIdLocator.nth(1).innerText()

    //Step 3 — Navigate to booking detail
    await page.getByText('View My Bookings').click();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    await page.locator('#booking-card').getByText('View Details').first().click();

    //Assert section headers
    const formattedDate = new Date(Date.now()).toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).replace(/^(\w+)\s/, '$1, ');
    await expect(page.getByText('Booking Information')).toBeVisible();
    await expect(page.getByText(formattedDate)).toBeVisible();

    //Step 4 — Validate booking ref
    const heading = page.locator('h1');
    const eventTitle = await heading.innerText();
    expect(eventTitle[0]).toEqual(bookingRef[0]);  //Assert first character of booking ref equals first character of event title

    //Step 5 — Check refund eligibility
    await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
    const spinner = page.locator('#refund-spinner');
    await expect(spinner).toBeVisible();
    await expect(spinner).not.toBeVisible({ timeout: 6000 });

    //Step 6 — Validate result (different assertions)
    //Assert result contains Not eligible for refund
    //Assert result contains Group bookings (3 tickets) are non-refundable
    await expect(page.getByText('Not eligible for refund. Group bookings (3 tickets) are non-refundable.')).toBeVisible();
});