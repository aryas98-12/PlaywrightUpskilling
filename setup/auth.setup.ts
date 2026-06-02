import { chromium } from '@playwright/test'
import { users } from '../test-data/users'
import { PageManager } from '../pages/client/clientSitePageManager'

async function globalSetup() {  

    const browser = await chromium.launch()

    for (let i = 0; i < users.length; i++) {

        const context = await browser.newContext()
        const page = await context.newPage()
        const pageManager = new PageManager(page)
        const loginPage = pageManager.getLoginPage()
        await loginPage.goToSite()
        await loginPage.loginToSite(users[i].email, users[i].password)
        await loginPage.verifyLoginSuccessful()
        await context.storageState({
            path: `playwright/.auth/user${i}.json`
        })
        await context.close()
    }
    await browser.close()
}

export default globalSetup