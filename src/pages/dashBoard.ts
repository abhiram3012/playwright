import { expect, type Locator, type Page } from '@playwright/test';

export class Dashboard{
    page: Page;
    #dashboardButton: Locator;
    constructor(page:Page){
        this.page = page;
        this.#dashboardButton = this.page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[8]/a');
    }
    async goToDashboard(){
        await this.#dashboardButton.click();
    }
}