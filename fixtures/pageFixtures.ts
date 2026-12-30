import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { AccountPage } from '../pages/AccountPage';
import { CartPage } from '../pages/CartPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { RegisterPage } from '../pages/RegisterPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

dotenv.config();

const appUrl = process.env.WEB_APP_URL;

if (!appUrl) {
    throw new Error('WEB_APP_URL must be configured in .env before running web tests.');
}

type PageFixtures = {
    accountPage: AccountPage;
    browserErrors: string[];
    cartPage: CartPage;
    homePage: HomePage;
    loginPage: LoginPage;
    productPage: ProductPage;
    registerPage: RegisterPage;
    searchResultsPage: SearchResultsPage;
};

export const test = base.extend<PageFixtures>({
    browserErrors: async ({ page }, use) => {
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await use(errors);
    },
    homePage: async ({ page, browserErrors }, use) => {
        void browserErrors;
        await page.goto(appUrl);
        await use(new HomePage(page));
    },
    accountPage: async ({ page }, use) => {
        await use(new AccountPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },
    searchResultsPage: async ({ page }, use) => {
        await use(new SearchResultsPage(page));
    },
});

test.afterEach(async ({ page, context }) => {
    if (!page.isClosed()) {
        await page.close();
    }
    if (context.pages().length === 0) {
        await context.close();
    }
});

export { expect } from '@playwright/test';
