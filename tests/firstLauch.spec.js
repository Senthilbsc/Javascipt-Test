// import {test, expect} from '@playwright/test';  

test('first URL Launch', async () => {
   const browser = await chromium.launch();
   const context = await browser.newContext(); 
   const page = await browser.newPage();   
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle(/Google/);
    await page.getByRole('button', {name: 'I agree'}).click();
    // await page.getByRole('combobox', {name: 'Search'}).click();
    // await page.getByRole('combobox', {name: 'Search'}).fill('Playwright');
    // await page.getByRole('combobox', {name: 'Search'}).press('Enter');
    // await expect(page).toHaveTitle(/Playwright/);
});



