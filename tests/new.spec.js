const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false  // Set to true to run in headless mode
  });

  const page = await browser.newPage();
  await page.goto('https://example.com');

  // Keep browser open for 5 seconds
  await page.waitForTimeout(5000);

  await browser.close();
})();