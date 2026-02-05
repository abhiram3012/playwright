import {test,expect} from '@playwright/test';  

test('search bus', async({page})=>{
    await page.goto('https://www.tgsrtcbus.in/');
    await page.click('a#close');
    await page.click('input#rc_select_0');
    await page.fill('input#rc_select_0','shirdi');
    await page.getByText('SHIRDI').click();
    await page.waitForTimeout(1000);
    await page.click('input#rc_select_1');
    await page.fill('input#rc_select_1','hyderabad');
    await page.click('text = HYDERABAD');
})