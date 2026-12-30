import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly accountMenu: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;
    private readonly cartButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.accountMenu = page.locator('#top-links').getByRole('link', { name: 'My Account' });
        this.searchInput = page.locator('#search input[name="search"]');
        this.searchButton = page.locator('#search button');
        this.cartButton = page.locator('#cart button');
    }

    /**
     * Opens the customer registration page from the account menu.
     */
    async openRegistrationPage(): Promise<void> {
        await this.accountMenu.click();
        await this.page.locator('#top-links').getByRole('link', { name: 'Register', exact: true }).click();
    }

    /**
     * Opens the customer login page from the account menu.
     */
    async openLoginPage(): Promise<void> {
        await this.accountMenu.click();
        await this.page.locator('#top-links').getByRole('link', { name: 'Login', exact: true }).click();
    }

    /**
     * Searches the catalog for a product.
     * @param productName - Product name to search for.
     */
    async searchProduct(productName: string): Promise<void> {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    /**
     * Opens the shopping cart using the header cart menu.
     */
    async openShoppingCart(): Promise<void> {
        await this.cartButton.click();
        await this.page.locator('#cart').getByRole('link', { name: 'View Cart', exact: true }).click();
    }
}
