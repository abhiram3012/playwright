import { expect, type Locator, type Page } from '@playwright/test';

export class AddEditDelete{
    page:Page;
    #username: Locator;
    #password: Locator;
    #submitButton: Locator;
    #pim: Locator;
    #addEmpButton: Locator;
    #firstName: Locator;
    #lastName: Locator;
    #employeeId: Locator;
    #saveButton: Locator;
    #editButton: Locator;
    #deleteButton: Locator;
    #maleSelect: Locator;
    #editSaving: Locator;
    constructor(page:Page){
        this.page = page;
        this.#username = this.page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[1]/div/div[2]/input');
        this.#password = this.page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[2]/div/div[2]/input');
        this.#submitButton = this.page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[3]/button');
        this.#pim = this.page.locator('//*[@id="app"]/div[2]/div[1]/aside/nav/div[2]/ul/li[2]/a');
        this.#addEmpButton = this.page.locator('//*[@id="app"]/div[2]/div[2]/div[2]/div/div[2]/div[1]/button');
        this.#firstName = this.page.locator('//*[@id="app"]/div[2]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[1]/div/div/div[2]/div[1]/div[2]/input');
        this.#lastName = this.page.locator('//*[@id="app"]/div[2]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[1]/div/div/div[2]/div[3]/div[2]/input');
        this.#employeeId = this.page.locator('//*[@id="app"]/div[2]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[2]/div/div/div[2]/input');
        this.#saveButton = this.page.locator('//*[@id="app"]/div[2]/div[2]/div[2]/div/div/form/div[2]/button[2]');
        this.#editButton = this.page.locator('//div[@class="data" and contains(text(),"001233")]/ancestor::div[@class="card-center"]//button[.//i[@class="oxd-icon bi-pencil-fill"]]');
        this.#deleteButton = this.page.locator('//div[@class="data" and contains(text(),"001233")]/ancestor::div[@class="card-center"]//button[.//i[@class="oxd-icon bi-trash"]]');
        this.#maleSelect = this.page.locator('//*[@id="app"]/div[2]/div[2]/div[2]/div/div/div/div[2]/div[1]/form/div[3]/div[2]/div[2]/div/div[2]/div[1]/div[2]/div/label');
        this.#editSaving = this.page.locator('//button[@type="submit"]');
    }
    async navigate(){
        await this.page.goto("https://vibetestq-osondemand.orangehrm.com/");
    }
    async login(){
        await this.#username.fill('abhiram');
        await this.#password.fill('Abhiram@123#');
        await this.#submitButton.click();
    }
    async pimNavigation(){
        await this.#pim.click();
    }
    async addEmployee(){
        await this.#addEmpButton.click();
        await this.#firstName.fill('john');
        await this.#lastName.fill('doe');
        await this.#employeeId.fill('777');
        await this.#saveButton.click();
        await this.pimNavigation();
    }
    async editEmployee(){
        await this.#editButton.click();
        await this.#maleSelect.click();
        await this.#editSaving.click();
    }
    async deleteEmployee(){
        await this.pimNavigation();
        await this.#deleteButton.click();
    }
}