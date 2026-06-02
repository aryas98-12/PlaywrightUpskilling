import { After, AfterStep, Before, Status } from "@cucumber/cucumber";
import { chromium } from "playwright";
import { PageManager } from "../../pages/client/clientSitePageManager";

Before(async function () {
    const browser = await chromium.launch({headless: false});
    const browserContext = await browser.newContext();
    this.page = await browserContext.newPage();
    this.pageManager = new PageManager(this.page); 
})

After(function(){
    console.log("Last LOC to be executed")
})

AfterStep(async function({result}){
    if(result.status === Status.FAILED){
        await this.page.screenshot()
    }
})