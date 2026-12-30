# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping-flow.spec.ts >> End-to-end customer shopping flow @master @sanity @regression @web @end-to-end
- Location: tests\web\end-to-end-shopping-flow.spec.ts:14:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Test source

```ts
  1  | import { test as base } from '@playwright/test';
  2  | import dotenv from 'dotenv';
  3  | import { AccountPage } from '../pages/AccountPage';
  4  | import { CartPage } from '../pages/CartPage';
  5  | import { HomePage } from '../pages/HomePage';
  6  | import { LoginPage } from '../pages/LoginPage';
  7  | import { ProductPage } from '../pages/ProductPage';
  8  | import { RegisterPage } from '../pages/RegisterPage';
  9  | import { SearchResultsPage } from '../pages/SearchResultsPage';
  10 | 
  11 | dotenv.config();
  12 | 
  13 | const appUrl = process.env.WEB_APP_URL;
  14 | 
  15 | if (!appUrl) {
  16 |     throw new Error('WEB_APP_URL must be configured in .env before running web tests.');
  17 | }
  18 | 
  19 | type PageFixtures = {
  20 |     accountPage: AccountPage;
  21 |     browserErrors: string[];
  22 |     cartPage: CartPage;
  23 |     homePage: HomePage;
  24 |     loginPage: LoginPage;
  25 |     productPage: ProductPage;
  26 |     registerPage: RegisterPage;
  27 |     searchResultsPage: SearchResultsPage;
  28 | };
  29 | 
  30 | export const test = base.extend<PageFixtures>({
  31 |     browserErrors: async ({ page }, use) => {
  32 |         const errors: string[] = [];
  33 |         page.on('pageerror', (error) => errors.push(error.message));
  34 |         await use(errors);
  35 |     },
  36 |     homePage: async ({ page, browserErrors }, use) => {
  37 |         void browserErrors;
> 38 |         await page.goto(appUrl);
     |                    ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
  39 |         await use(new HomePage(page));
  40 |     },
  41 |     accountPage: async ({ page }, use) => {
  42 |         await use(new AccountPage(page));
  43 |     },
  44 |     cartPage: async ({ page }, use) => {
  45 |         await use(new CartPage(page));
  46 |     },
  47 |     loginPage: async ({ page }, use) => {
  48 |         await use(new LoginPage(page));
  49 |     },
  50 |     productPage: async ({ page }, use) => {
  51 |         await use(new ProductPage(page));
  52 |     },
  53 |     registerPage: async ({ page }, use) => {
  54 |         await use(new RegisterPage(page));
  55 |     },
  56 |     searchResultsPage: async ({ page }, use) => {
  57 |         await use(new SearchResultsPage(page));
  58 |     },
  59 | });
  60 | 
  61 | test.afterEach(async ({ page, context }) => {
  62 |     if (!page.isClosed()) {
  63 |         await page.close();
  64 |     }
  65 |     if (context.pages().length === 0) {
  66 |         await context.close();
  67 |     }
  68 | });
  69 | 
  70 | export { expect } from '@playwright/test';
  71 | 
```