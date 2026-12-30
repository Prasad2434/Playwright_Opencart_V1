import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

function parsePrice(price: string): number {
    const amount = Number(price.replace(/[^0-9.]/g, ''));

    if (!Number.isFinite(amount)) {
        throw new Error(`Unable to parse price: "${price}"`);
    }

    return amount;
}

test('End-to-end customer shopping flow @master @sanity @regression @web @end-to-end', async ({
    accountPage,
    browserErrors,
    cartPage,
    homePage,
    loginPage,
    productPage,
    registerPage,
    searchResultsPage,
}) => {
    const customer = await RandomDataUtil.generateCustomerRegistrationData();
    const productName = process.env.PRODUCT_NAME;
    const quantity = Number(process.env.PRODUCT_QUANTITY);
    const configuredCartTotal = process.env.TOTAL_PRICE;

    if (!productName || !Number.isInteger(quantity) || quantity < 1 || !configuredCartTotal) {
        throw new Error('PRODUCT_NAME, a positive integer PRODUCT_QUANTITY, and TOTAL_PRICE must be set in .env.');
    }

    await test.step('1) Open the storefront and register a unique customer', async () => {
        await homePage.openRegistrationPage();
        expect(await registerPage.isRegistrationPageExists()).toBe(true);
        await registerPage.completeRegistration(customer);
        expect(await registerPage.isAccountCreatedConfirmationExists()).toBe(true);
        await registerPage.continueToAccount();
        expect(await accountPage.isAccountDashboardExists()).toBe(true);
    });

    await test.step('2) Log out of the newly registered account', async () => {
        await accountPage.logout();
        expect(await accountPage.isLogoutConfirmationExists()).toBe(true);
        await accountPage.continueAfterLogout();
    });

    await test.step('3) Log in again with the new customer credentials', async () => {
        await homePage.openLoginPage();
        expect(await loginPage.isLoginPageExists()).toBe(true);
        await loginPage.login(customer.email, customer.password);
        expect(await accountPage.isAccountDashboardExists()).toBe(true);
    });

    let productPrice = '';

    await test.step('4) Search for the configured product and open its details', async () => {
        await homePage.searchProduct(productName);
        expect(await searchResultsPage.isProductVisible(productName)).toBe(true);
        await searchResultsPage.openProduct(productName);
        expect(await productPage.isProductDetailsPageExists()).toBe(true);
        expect(await productPage.getProductName()).toBe(productName);
        productPrice = await productPage.getProductPrice();
        expect(parsePrice(productPrice)).toBeGreaterThan(0);
    });

    await test.step('5) Add the product to the cart', async () => {
        await productPage.addToCart(quantity);
        expect(await productPage.isProductAddedConfirmationExists(productName)).toBe(true);
    });

    await test.step('6) Verify the cart item, quantity, price, and total', async () => {
        await homePage.openShoppingCart();
        expect(await cartPage.isProductInCart(productName)).toBe(true);
        expect(await cartPage.getProductQuantity(productName)).toBe(String(quantity));

        const cartUnitPrice = await cartPage.getProductUnitPrice(productName);
        const productUnitPrice = parsePrice(productPrice);
        expect(parsePrice(cartUnitPrice)).toBe(productUnitPrice);

        const expectedLineTotalInCents = Math.round(productUnitPrice * 100) * quantity;
        const actualLineTotalInCents = Math.round(parsePrice(await cartPage.getProductLineTotal(productName)) * 100);
        expect(actualLineTotalInCents).toBe(expectedLineTotalInCents);
        expect(parsePrice(await cartPage.getGrandTotal())).toBe(parsePrice(configuredCartTotal));
    });

    await test.step('7) Confirm the journey completed without uncaught browser errors', async () => {
        expect(browserErrors).toEqual([]);
    });

    console.log('Completed the OpenCart customer shopping journey successfully.');
});
