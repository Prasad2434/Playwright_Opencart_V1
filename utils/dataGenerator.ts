export type CustomerRegistrationData = {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
};

export class RandomDataUtil {
    /**
     * Generates unique customer details for a registration flow.
     * @returns A promise for customer details with a unique email and password.
     */
    static async generateCustomerRegistrationData(): Promise<CustomerRegistrationData> {
        const { faker } = await import('@faker-js/faker');
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();

        return {
            firstName,
            lastName,
            email: `${faker.string.alphanumeric(16).toLowerCase()}@example.com`,
            telephone: faker.string.numeric(10),
            password: `OpenCart@${faker.string.alphanumeric(12)}1`,
        };
    }
}
