import { test, expect } from '@playwright/test';

test("Calendar validations",async({page})=>
{
    const monthNumber = "12";
    const date = "29";
    const year = "1998";

    const calender = page.locator(".react-date-picker__inputGroup");
    const previous = page.getByText('‹');
    const next = page.getByText('›');
    const monthYearLabel = page.locator(".react-calendar__navigation__label");
    
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await calender.click();
    await monthYearLabel.click();  //Moves to 2026 months view
    await monthYearLabel.click();  //Moves to 2021-2030 years view
    const currentYearPeriod = monthYearLabel.locator('span');
    let yearPeriod = await currentYearPeriod.textContent();
    let yearArray = yearPeriod?.split(" ");
    while(!((Number(year) > Number(yearArray?.[0])) && (Number(year) < Number(yearArray?.[2]))))
    {
        if(Number(year) < Number(yearArray?.[0]))
        {
            await previous.click();
        }
        else if(Number(year) > Number(yearArray?.[2]))
        {
            await next.click();
        }
        yearPeriod = await currentYearPeriod.textContent();
        yearArray = yearPeriod?.split(" ");
    }
    await page.getByText(year, { exact: true }).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
    await page.locator('abbr').getByText(date, { exact: true }).click();
    const selectedDate = await page.locator('div[class="react-date-picker__inputGroup"] input[name="date"]').getAttribute('value');
    console.log(selectedDate);
    const selectedDateArray = selectedDate?.split("-") || [];
    console.log(selectedDateArray);
    expect(selectedDateArray[0]).toEqual(year);
    expect(selectedDateArray[1]).toEqual(monthNumber.padStart(2, '0'));  //Ensures month is in 2-digit format
    expect(selectedDateArray[2]).toEqual(date.padStart(2, '0'));  //Ensures date is in 2-digit format
})