import { Locator, Page } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly productTitle: Locator;
    private readonly productPrice: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productTitle = page.locator('#content h1');
        this.productPrice = page.locator('#content .list-unstyled h2');
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.locator('#button-cart');
    }

    /**
     * Checks whether a product details page is displayed.
     * @returns True when the product title is visible.
     */
    async isProductDetailsPageExists(): Promise<boolean> {
        await this.productTitle.waitFor({ state: 'visible' });
        return this.productTitle.isVisible();
    }

    /**
     * Reads the displayed product name.
     * @returns Product title text.
     */
    async getProductName(): Promise<string> {
        return (await this.productTitle.innerText()).trim();
    }

    /**
     * Reads the displayed product price.
     * @returns Product price text.
     */
    async getProductPrice(): Promise<string> {
        return (await this.productPrice.innerText()).trim();
    }

    /**
     * Sets the requested product quantity and adds the product to the cart.
     * @param quantity - Number of units to add.
     */
    async addToCart(quantity: number): Promise<void> {
        await this.quantityInput.fill(String(quantity));
        await this.addToCartButton.click();
    }

    /**
     * Checks whether the product-added confirmation is displayed.
     * @param productName - Product name expected in the confirmation.
     * @returns True when a matching success message is visible.
     */
    async isProductAddedConfirmationExists(productName: string): Promise<boolean> {
        const confirmation = this.page.locator('.alert-success').filter({ hasText: productName });
        await confirmation.waitFor({ state: 'visible' });
        return confirmation.isVisible();
    }
}
