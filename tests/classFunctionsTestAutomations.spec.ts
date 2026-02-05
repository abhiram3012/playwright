import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/loginPage';
import { JsonUpload } from '../src/pages/jsonUpload';

test.describe('new test using classes', () => {
    let loginPage: LoginPage;
    let jsonUpload: JsonUpload;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        jsonUpload = new JsonUpload(page);
        await loginPage.navigate();
    });

    test('should login successfully', async () => {
        await loginPage.enterUserName('Admin');
        await loginPage.enterPassword('admin123');
        await loginPage.clickLogin();
        await loginPage.verifyLogin();
        await jsonUpload.goToPim();
        await jsonUpload.clickOnAdd();
        await jsonUpload.fillDetails('C:/Users/Admin/Documents/Training/src/data/uploadData.json');
    });
});