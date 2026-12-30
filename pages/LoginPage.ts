import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly accountDashboardHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.emailInput = page.locator('#input-email');
        this.passwordInput = page.locator('#input-password');
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.accountDashboardHeading = page.getByRole('heading', { name: 'My Account', exact: true }).first();
    }

    /**
     * Checks whether the customer login form is displayed.
     * @returns True when the login heading is visible.
     */
    async isLoginPageExists(): Promise<boolean> {
        return this.page.getByRole('heading', { name: 'Returning Customer', exact: true }).isVisible();
    }

    /**
     * Signs in with the supplied customer credentials.
     * @param email - Customer email address.
     * @param password - Customer password.
     */
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.accountDashboardHeading.waitFor({ state: 'visible' });
    }
}
