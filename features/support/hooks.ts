import { Before, After, setWorldConstructor, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';

// Give the browser 20 seconds to open instead of 5
setDefaultTimeout(20000);

export class CustomWorld {
  page!: Page;
  browser!: Browser;
}

setWorldConstructor(CustomWorld);

Before(async function (this: CustomWorld) {
  // Opening the browser
  this.browser = await chromium.launch({ headless: false }); 
  const context = await this.browser.newContext();
  this.page = await context.newPage();
});

After(async function (this: CustomWorld) {
  // Only try to close if they exist
  if (this.page) await this.page.close();
  if (this.browser) await this.browser.close();
});