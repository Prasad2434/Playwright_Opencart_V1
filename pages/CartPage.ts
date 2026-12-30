import { Locator, Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly productRows: Locator;
    private readonly totalRows: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productRows = page.locator('#content .table-responsive tbody tr');
        this.totalRows = page.locator('#content .table-bordered').last().locator('tbody tr');
    }

    /**
     * Checks whether the expected product is present in the cart.
     * @param productName - Product name expected in the cart.
     * @returns True when a matching cart row is visible.
     */
    async isProductInCart(productName: string): Promise<boolean> {
        const productRow = this.productRows.filter({ hasText: productName }).first();
        await productRow.waitFor({ state: 'visible' });
        return productRow.isVisible();
    }

    /**
     * Reads the quantity for a product in the cart.
     * @param productName - Product name in the cart.
     * @returns Quantity entered for the product.
     */
    async getProductQuantity(productName: string): Promise<string> {
        const productRow = this.productRows.filter({ hasText: productName });
        return productRow.locator('input[name^="quantity"]').inputValue();
    }

    /**
     * Reads the cart's unit price for a product.
     * @param productName - Product name in the cart.
     * @returns Unit price shown in the cart.
     */
    async getProductUnitPrice(productName: string): Promise<string> {
        const productRow = this.productRows.filter({ hasText: productName });
        return (await productRow.locator('td').nth(4).innerText()).trim();
    }

    /**
     * Reads the cart line total for a product.
     * @param productName - Product name in the cart.
     * @returns Line total shown in the cart.
     */
    async getProductLineTotal(productName: string): Promise<string> {
        const productRow = this.productRows.filter({ hasText: productName });
        return (await productRow.locator('td').nth(5).innerText()).trim();
    }

    /**
     * Reads the grand total displayed in the cart.
     * @returns Cart grand total text.
     */
    async getGrandTotal(): Promise<string> {
        const totalRow = this.totalRows.filter({ hasText: /Total:/ });
        return (await totalRow.locator('td').last().innerText()).trim();
    }
}
