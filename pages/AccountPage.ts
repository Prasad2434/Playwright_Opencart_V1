import { Locator, Page } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly accountMenu: Locator;
    private readonly logoutMenu: Locator;
    private readonly continueButton: Locator;
    private readonly logoutHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.accountMenu = page.locator('#top-links').getByRole('link', { name: 'My Account' });
        this.logoutMenu = page.locator('#top-links .dropdown-menu').getByRole('link', { name: 'Logout', exact: true });
        this.continueButton = page.getByRole('link', { name: 'Continue', exact: true });
        this.logoutHeading = page.getByRole('heading', { name: 'Account Logout', exact: true });
    }

    /**
     * Checks whether the authenticated account dashboard is displayed.
     * @returns True when the account heading is visible.
     */
    async isAccountDashboardExists(): Promise<boolean> {
        return this.page.getByRole('heading', { name: 'My Account', exact: true }).first().isVisible();
    }

    /**
     * Signs the customer out through the account menu.
     */
    async logout(): Promise<void> {
        try {
            await this.accountMenu.click();
            await this.logoutMenu.click();
            await this.logoutHeading.waitFor({ state: 'visible' });
        } catch (error) {
            console.error(`Customer logout failed: ${error}`);
            throw error;
        }
    }

    /**
     * Checks whether the logout confirmation page is displayed.
     * @returns True when the logout heading is visible.
     */
    async isLogoutConfirmationExists(): Promise<boolean> {
        return this.logoutHeading.isVisible();
    }

    /**
     * Continues from the logout confirmation page.
     */
    async continueAfterLogout(): Promise<void> {
        await this.continueButton.click();
    }
}
