import { expect, type Locator, type Page } from '@playwright/test';
import fs from 'fs';

export class JsonUpload {
    page: Page;
    #pimButton: Locator;
    #addButton: Locator;
    #firstName: Locator;
    #middleName: Locator;
    #lastName: Locator;
    #employeeId: Locator;
    #saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.#pimButton = this.page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[2]/a');
        this.#addButton = this.page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[2]/div[1]/button');
        this.#firstName = this.page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[1]/div/div/div[2]/div[1]/div[2]/input');
        this.#middleName = this.page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[1]/div/div/div[2]/div[2]/div[2]/input');
        this.#lastName = this.page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[1]/div/div/div[2]/div[3]/div[2]/input');
        this.#employeeId = this.page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[2]/div/div/div[2]/input');
        this.#saveButton = this.page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[2]/button[2]');
    }

    async goToPim() {
        await this.#pimButton.click();
    }

    async clickOnAdd() {
        //await this.page.waitForTimeout(5000);
        await this.#addButton.click();
    }

    async fillDetails(jsonFilePath: string) {
        const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));
        for (let i = 0; i < jsonData.length; i++) {
            const { first_name, middle_name, last_name,emp_no} = jsonData[i];

            // await this.page.waitForSelector(this.#firstName);
            // await this.page.waitForSelector(this.#middleName);
            // await this.page.waitForSelector(this.#lastName);
            await this.page.waitForTimeout(4000);
            await this.#firstName.fill(first_name);
            await this.#middleName.fill(middle_name);
            await this.#lastName.fill(last_name);
            await this.#employeeId.fill(emp_no);
            await this.#saveButton.click();
            await this.page.waitForTimeout(10000);
            await this.goToPim();
            await this.clickOnAdd();
        }
    }
}
