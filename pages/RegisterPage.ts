import { Locator, Page } from '@playwright/test';
import { CustomerRegistrationData } from '../utils/dataGenerator';

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly telephoneInput: Locator;
    private readonly passwordInput: Locator;
    private readonly passwordConfirmationInput: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;
    private readonly accountCreatedHeading: Locator;
    private readonly confirmationContinueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.firstNameInput = page.locator('#input-firstname');
        this.lastNameInput = page.locator('#input-lastname');
        this.emailInput = page.locator('#input-email');
        this.telephoneInput = page.locator('#input-telephone');
        this.passwordInput = page.locator('#input-password');
        this.passwordConfirmationInput = page.locator('#input-confirm');
        this.privacyPolicyCheckbox = page.locator('#input-agree');
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
        this.accountCreatedHeading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!',
            exact: true,
        });
        this.confirmationContinueButton = page.getByRole('link', { name: 'Continue', exact: true });
    }

    /**
     * Checks whether the customer registration form is displayed.
     * @returns True when the registration heading is visible.
     */
    async isRegistrationPageExists(): Promise<boolean> {
        return this.page.getByRole('heading', { name: 'Register Account', exact: true }).isVisible();
    }

    /**
     * Submits the registration form with generated customer details.
     * @param customer - Details for the new customer.
     */
    async completeRegistration(customer: CustomerRegistrationData): Promise<void> {
        try {
            await this.firstNameInput.fill(customer.firstName);
            await this.lastNameInput.fill(customer.lastName);
            await this.emailInput.fill(customer.email);
            await this.telephoneInput.fill(customer.telephone);
            await this.passwordInput.fill(customer.password);
            await this.passwordConfirmationInput.fill(customer.password);
            await this.privacyPolicyCheckbox.check();
            await this.continueButton.click();
            await this.accountCreatedHeading.waitFor({ state: 'visible' });
        } catch (error) {
            console.error(`Customer registration failed: ${error}`);
            throw error;
        }
    }

    /**
     * Checks whether the account-created confirmation is displayed.
     * @returns True when the account-created heading is visible.
     */
    async isAccountCreatedConfirmationExists(): Promise<boolean> {
        return this.accountCreatedHeading.isVisible();
    }

    /**
     * Continues from the account-created confirmation to the account dashboard.
     */
    async continueToAccount(): Promise<void> {
        await this.confirmationContinueButton.click();
    }
}
