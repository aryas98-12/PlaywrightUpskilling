import { test as base } from '@playwright/test';

type TestData = {
    productName : string,
    emailId: string,
    password: string,
    creditCardNumber: string,
    name: string,
    cvv: string,
    couponValue: string,
    countryName: string
}

export const customtest = base.extend<{data: TestData;}>
({
    data: async ({ }, use) => {
        await use({
            productName: "ZARA COAT 3",
            emailId: "anshika@gmail.com",
            password: "Iamking@000",
            creditCardNumber: "4542 9931 9292 2293",
            name: "Anshika",
            cvv: "452",
            couponValue: "rahulshettyacademy",
            countryName: "Cuba"
        })
    },
})