import { Locator, Page } from '@playwright/test';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly productCards: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productCards = page.locator('#content .product-thumb');
    }

    /**
     * Checks whether a product is present in the search results.
     * @param productName - Product name to find.
     * @returns True when a matching product card is visible.
     */
    async isProductVisible(productName: string): Promise<boolean> {
        const productCard = this.productCards.filter({ hasText: productName }).first();
        await productCard.waitFor({ state: 'visible' });
        return productCard.isVisible();
    }

    /**
     * Opens the product details from the matching search result.
     * @param productName - Product name to open.
     */
    async openProduct(productName: string): Promise<void> {
        await this.productCards
            .filter({ hasText: productName })
            .getByRole('link', { name: productName, exact: true })
            .first()
            .click();
    }
}
