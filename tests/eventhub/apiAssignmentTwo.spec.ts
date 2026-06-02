/*
Assignment: Cross-User Booking Access Denied
What you are testing: User A (Yahoo) creates a booking via a direct API call — no browser UI involved. 
User B (Gmail) logs in through the browser and tries to open that booking's URL directly. 
User B must see an "Access Denied" error.
*/

/*
Setup
BASE_URL = https://eventhub.rahulshettyacademy.com
API_URL = BASE_URL + /api
Create Two accounts: ex : Yahoo email , Gmail email   - (Dummies can be ok no need of giving real emails)
Have below link handy for API Documentation
https://api.eventhub.rahulshettyacademy.com/api/docs/
*/

import { test, expect, request, Page } from '@playwright/test'

const BASE_URL = "https://eventhub.rahulshettyacademy.com"
const API_BASE_URL = "https://api.eventhub.rahulshettyacademy.com"
const yahooPayload = { email: "aryas@yahoo.com", password: "Yahoo@123" }
const gmailUser = { email: "aryas@test.com", password: "Aryas@123" }

async function loginAs(page: Page, gmailPayload: any) {
    await page.goto(BASE_URL);
    await page.getByLabel('Email').fill(gmailPayload.email);
    await page.getByLabel('Password').fill(gmailPayload.password);
    await page.getByRole('button').click();
    await expect(page.getByText(gmailPayload.email)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

test('Cross-User Booking Access Denied', async ({ page }) => {
    //Step 1 — Login as Yahoo user via API  -
    //Use request.post() to call POST /api/auth/login - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Auth/post_auth_login)
    //Pass { email, password } as the request body under the data key
    //Assert the response is OK (loginRes.ok() is truthy)
    //Parse the JSON response and extract token — you will use this for all subsequent API calls
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post(`${API_BASE_URL}/api/auth/login`, { data: yahooPayload })
    expect(loginResponse.ok()).toBeTruthy()
    const loginResponseJson = await loginResponse.json();
    const yahooToken = loginResponseJson.token;

    //Step 2 — Fetch events via API to get a valid event ID
    //Use request.get() to call GET /api/events - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Events/get_events)
    //Pass Authorization: Bearer <token> in the request headers
    //Assert the response is OK
    //Parse the JSON, read data[0].id — store this as eventId
    const eventsResponse = await apiContext.get(`${API_BASE_URL}/api/events`,
        {
            headers: { 'Authorization': `Bearer ${yahooToken}` }
        })
    await expect(eventsResponse.ok()).toBeTruthy()
    const eventsResponseJson = await eventsResponse.json()
    const eventId = eventsResponseJson.data[0].id;

    /*
    Step 3 — Create a booking via API as Yahoo user
    Use request.post() to call POST /api/bookings  - (Refer below API Doc link to construct )-
    https://api.eventhub.rahulshettyacademy.com/api/docs/#/Bookings/post_bookings
    Pass Authorization: Bearer <token> in headers
    Pass the booking payload in data:
    eventId — from Step 2
    customerName — any name e.g. 'Yahoo User'
    customerEmail — Yahoo user's email
    customerPhone — any 10-digit number
    quantity — 1
    Assert the response is OK
    Parse the JSON and extract data.id — store as yahooBookingId*/
    const yahooNewBookingPayload = { customerName: "Yahoo User", customerEmail: "aryas@yahoo.com", customerPhone: "1234567890", quantity: 1, eventId: parseInt(eventId) }

    const createBookingResponse = await apiContext.post(`${API_BASE_URL}/api/bookings`,
        {
            data: yahooNewBookingPayload,
            headers: { 'Authorization': `Bearer ${yahooToken}` }
        })
    await expect(createBookingResponse.ok()).toBeTruthy()
    const createBookingResponseJson = await eventsResponse.json()
    const yahooBookingId = createBookingResponseJson.data.id;

    /*
    Step 4 — Login as Gmail user via browser UI
    Call your loginAs(page, GMAIL_USER) helper
    */
    await loginAs(page, gmailUser)
    /*
    Step 5 — Navigate to Yahoo's booking URL as Gmail user
    Navigate directly to /bookings/${yahooBookingId}
    Pass { waitUntil: 'networkidle' } as the navigation option so the page fully resolves before asserting
    */
    await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, { waitUntil: 'networkidle' })

    /*
    Step 6 — Validate Access Denied
    Assert text Access Denied is visible
    Assert text You are not authorized to view this booking is visible
    */
    await expect(page.getByText('Booking not found')).toBeVisible()
    await expect(page.getByText("This booking doesn't exist or may have been cancelled.")).toBeVisible()
})