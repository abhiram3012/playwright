import { test, expect } from '@playwright/test';

test('filter buses', async ({ page }) => {
    await page.goto('https://www.apsrtconline.in/oprs-web/guest/home.do?h=1');
    await page.locator('//*[@id="fromPlaceName"]').fill('Hyderabad');
    //await page.locator('#fromPlaceName').fill('Hyderabad');
    await page.locator('ul.ui-autocomplete li', {
        hasText: 'HYDERABAD'
    }).first().click();
    await page.locator('//*[@id="toPlaceName"]').fill('vijayawada');
    //await page.locator('#toPlaceName').fill('vijayawada');
    await page.locator('ul.ui-autocomplete li', {
        hasText: 'VIJAYAWADA'
    }).first().click();
    await page.locator('//*[@id="txtJourneyDate"]').click();
    //await page.locator('#txtJourneyDate').click();
    await page.locator('//td[@data-month="0" and @data-year="2026"]//a[text()="30"]').click();
    //await page.locator('td[data-month="0"][data-year="2026"] a:has-text("30")').click();
    await page.locator('//*[@id="txtReturnJourneyDate"]').click();
    //await page.locator('#txtReturnJourneyDate').click();
    await page.locator('//td[@data-month="0" and @data-year="2026"]//a[text()="30"]').first().click();
    //await page.locator('td[data-month="1"][data-year="2026"] a:has-text("3")').nth(0).click();
    await page.locator('//*[@id="searchBtn"]').click();
    //await page.locator('#searchBtn').click();
    await page.locator('//span[@id="BtFid"]').click();
    //await page.locator('#BtFid').click();
    await page.locator('//input[@id="Bustypes200"]').click();
    //await page.locator('#Bustypes200').click();
    const busList = await page.$$('//div[@class="srvceNO" and not(ancestor-or-self::*[contains(@style, "display: none;")])]');
    //const busList = await page.$$('div.srvceNO:visible');
    await page.waitForTimeout(10000);
    console.log(busList.length);
    for(const bus of busList){
        const busName = await bus.textContent();
        console.log(busName?.trim());
    }
    
});
