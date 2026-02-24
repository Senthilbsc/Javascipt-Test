// import {test,expect} from '@playwright/test'

// test('Login HRM Apps', async({page})=>{

//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
//     await page.locator('[name="username"]').fill("Admin")
//     await page.locator('[name="password"]').fill("admin123")
//     await page.locator("xpath=//button[text()= ' Login ']").click()
//     await expect(page).toHaveTitle('OrangeHRM')
//     await page.getByAltText("profile picture").click
//     await page.locator("xpath=//a[text()='Logout']").click()

// })

import { test, expect } from '@playwright/test';

test('Login HRM Apps', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await page.locator('[name="username"]').fill("Admin");
  await page.locator('[name="password"]').fill("admin123");
  await page.locator("xpath=//button[normalize-space(text())='Login']").click();
  
  await expect(page).toHaveTitle('OrangeHRM');
  
  await page.getByAltText("profile picture").click();
  await expect(page.locator("xpath=//a[text()='Logout']")).toBeVisible()
  await page.locator("xpath=//a[text()='Logout']").click();
});
