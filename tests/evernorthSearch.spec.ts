import { test, expect } from '@playwright/test';

test('search evernorth on Google and filter links', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.locator('//*[@id="APjFqb"]').fill('evernorth');
  await page.locator('//*[@id="APjFqb"]').press('Enter');
  await page.waitForSelector('h3');

  const links = await page.$$eval('a', anchors => {
    return anchors
      .map(anchor => anchor.href)
      .filter(href => href && href.includes('evernorth'));
  });

  console.log('Links containing "evernorth":');
  links.forEach(link => console.log(link));

  expect(links.length).toBeGreaterThan(0);
});
