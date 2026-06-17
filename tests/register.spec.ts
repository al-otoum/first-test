import { test, expect } from '@playwright/test';
import { RegisterPage } from '../Pages/RegisterPage';
import { RegisterUserData, RegisterCompanyData } from '../Pages/RegisterPage';

//Shared test data 
function uniqueEmail(prefix = 'qa.user') {
    return `${prefix}.${Date.now()}@example.com`;
}

const validUser = (): RegisterUserData => ({
    firstName:       'Ahmad',
    lastName:        'Tester',
    position:        'QA Engineer',
    workEmail:       uniqueEmail('qa.register'),
    password:        'StrongPass@123',
    confirmPassword: 'StrongPass@123',
    phoneNumber:     '0599999999',
});

const validCompany = (): RegisterCompanyData => ({
    companyName:  `Geo Test Co ${Date.now()}`,
    businessType: 'Software Development',
    website:      'https://example.com',
    street:       'Main Street 12',
    city:         'Ramallah',
    state:        'West Bank',
    zipCode:      '00972',
    country:      'Palestine',
});

//Positive scenarios
test.describe('Register Page - Positive', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        await registerPage.navigate();
        await registerPage.expectLoaded();
    });

    test('TC-R-001: should display all required form fields', async () => {
        await expect(registerPage.firstNameInput).toBeVisible();
        await expect(registerPage.lastNameInput).toBeVisible();
        await expect(registerPage.positionInput).toBeVisible();
        await expect(registerPage.workEmailInput).toBeVisible();
        await expect(registerPage.passwordInput).toBeVisible();
        await expect(registerPage.confirmPasswordInput).toBeVisible();
        await expect(registerPage.phoneNumberInput).toBeVisible();
        await expect(registerPage.companyNameInput).toBeVisible();
        await expect(registerPage.submitButton).toBeVisible();
    });

    test('TC-R-002: submit button should be disabled on page load', async () => {
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-003: should fill all user section fields correctly', async () => {
        const user = validUser();
        await registerPage.fillUserSection(user);

        await expect(registerPage.firstNameInput).toHaveValue(user.firstName);
        await expect(registerPage.lastNameInput).toHaveValue(user.lastName);
        await expect(registerPage.positionInput).toHaveValue(user.position);
        await expect(registerPage.workEmailInput).toHaveValue(user.workEmail);
        await expect(registerPage.phoneNumberInput).toHaveValue(user.phoneNumber);
    });

    test('TC-R-004: should fill all company section fields correctly', async () => {
        const company = validCompany();
        await registerPage.fillCompanySection(company);

        await expect(registerPage.companyNameInput).toHaveValue(company.companyName);
        await expect(registerPage.businessTypeInput).toHaveValue(company.businessType!);
        await expect(registerPage.websiteInput).toHaveValue(company.website!);
        await expect(registerPage.streetInput).toHaveValue(company.street!);
        await expect(registerPage.cityInput).toHaveValue(company.city!);
        await expect(registerPage.stateInput).toHaveValue(company.state!);
        await expect(registerPage.zipCodeInput).toHaveValue(company.zipCode!);
        await expect(registerPage.countryInput).toHaveValue(company.country!);
    });

    test('TC-R-005: should toggle password visibility', async () => {
        await registerPage.passwordInput.fill('StrongPass@123');
        await expect(registerPage.passwordInput).toHaveAttribute('type', 'password');

        await registerPage.togglePasswordVisibility();
        await expect(registerPage.passwordInput).toHaveAttribute('type', 'text');

        await registerPage.togglePasswordVisibility();
        await expect(registerPage.passwordInput).toHaveAttribute('type', 'password');
    });

    test('TC-R-006: should toggle confirm password visibility', async () => {
        await registerPage.confirmPasswordInput.fill('StrongPass@123');
        await expect(registerPage.confirmPasswordInput).toHaveAttribute('type', 'password');

        await registerPage.toggleConfirmPasswordVisibility();
        await expect(registerPage.confirmPasswordInput).toHaveAttribute('type', 'text');

        await registerPage.toggleConfirmPasswordVisibility();
        await expect(registerPage.confirmPasswordInput).toHaveAttribute('type', 'password');
    });

    test('TC-R-007: should navigate to login page when clicking "Login" link', async ({ page }) => {
        await registerPage.clickGoToLogin();
        await expect(page).toHaveURL(/.*login/);
    });

    test('TC-R-008: should navigate to home page when clicking "Back to Home"', async ({ page }) => {
        await registerPage.clickBackToHome();
        await expect(page).not.toHaveURL(/.*register/);
    });
    //E2E

    test('TC-R-009: should register successfully with valid full data', async () => {
        test.skip(true, 'Skipped: Turnstile captcha requires test sitekey - contact dev team');
        const user    = validUser();
        const company = validCompany();
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(company);
        await registerPage.expectSubmitEnabled();
        await registerPage.clickSubmit();
        await registerPage.expectRegistrationSuccess();
    });

    test('TC-R-010: should register with only required fields (no optional company fields)', async () => {
        test.skip(true, 'Skipped: Turnstile captcha requires test sitekey - contact dev team');
        const user = validUser();
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection({ companyName: `Test Co ${Date.now()}` });
        await registerPage.expectSubmitEnabled();
        await registerPage.clickSubmit();
        await registerPage.expectRegistrationSuccess();
    });
});

//Negative scenarios
test.describe('Register Page - Negative', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        await registerPage.navigate();
        await registerPage.expectLoaded();
    });

    test('TC-R-011: submit button stays disabled when required fields are empty', async () => {
        await registerPage.fillCompanySection({ companyName: 'Some Company' });
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-012: submit button stays disabled when only company name is filled', async () => {
        await registerPage.fillCompanySection({ companyName: 'Test Co' });
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-013: submit button stays disabled when passwords do not match', async () => {
        const user = validUser();
        user.confirmPassword = 'DifferentPass@999';
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-014: submit button stays disabled when password is too short', async () => {
        const user = validUser();
        user.password        = '123';
        user.confirmPassword = '123';
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-015: submit stays disabled with weak password (no special chars)', async () => {
    const user = validUser();
    user.password        = 'alllowercase';
    user.confirmPassword = 'alllowercase';
    await registerPage.fillUserSection(user);
    await registerPage.expectSubmitDisabled();
});

test('TC-R-016: submit stays disabled with numbers-only password', async () => {
    const user = validUser();
    user.password        = '12345678';
    user.confirmPassword = '12345678';
    await registerPage.fillUserSection(user);
    await registerPage.expectSubmitDisabled();
});
    test('TC-R-017: submit button stays disabled with invalid email format', async () => {
        const user = validUser();
        user.workEmail = 'not-an-email';
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-018: submit button stays disabled with email missing domain', async () => {
        const user = validUser();
        user.workEmail = 'user@';
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-019: submit button stays disabled when firstName is missing', async () => {
        const user = validUser();
        user.firstName = '';
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-020: submit button stays disabled when lastName is missing', async () => {
        const user = validUser();
        user.lastName = '';
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-021: submit button stays disabled when phone number is missing', async () => {
        const user = validUser();
        user.phoneNumber = '';
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-022: submit button stays disabled when company name is missing', async () => {
        await registerPage.fillUserSection(validUser());
        await registerPage.fillCompanySection({ companyName: '' });
        await registerPage.expectSubmitDisabled();
    });
});

//UI & Validation 
test.describe('Register Page - UI & Validation', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        await registerPage.navigate();
        await registerPage.expectLoaded();
    });

    test('TC-R-023: password field should be masked by default', async () => {
        await registerPage.passwordInput.fill('SomePassword');
        await expect(registerPage.passwordInput).toHaveAttribute('type', 'password');
    });

    test('TC-R-024: confirm password field should be masked by default', async () => {
        await registerPage.confirmPasswordInput.fill('SomePassword');
        await expect(registerPage.confirmPasswordInput).toHaveAttribute('type', 'password');
    });
//flexability
    test('TC-R-025: optional fields should accept empty values without errors', async () => {
        await registerPage.fillUserSection(validUser());
        await registerPage.fillCompanySection({ companyName: 'Solo Company' });
        await expect(registerPage.websiteInput).toHaveValue('');
        await expect(registerPage.streetInput).toHaveValue('');
        await expect(registerPage.cityInput).toHaveValue('');
    });

    test('TC-R-026: page URL should be /register on load', async ({ page }) => {
        await expect(page).toHaveURL(/.*register/);
    });
});

//Security 
test.describe('Register Page - Security', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        await registerPage.navigate();
        await registerPage.expectLoaded();
    });
//attack
    test('TC-R-027: should not execute XSS in firstName field', async ({ page }) => {
        page.on('dialog', dialog => {
            throw new Error(`XSS detected: ${dialog.message()}`);
        });
        const user = validUser();
        user.firstName = "<script>alert('xss')</script>";
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        const bodyContent = await page.locator('body').innerHTML();
        expect(bodyContent).not.toContain("<script>alert('xss')</script>");
    });
  //stress testing
  
    test('TC-R-028: should handle very long input in text fields', async () => {
        const longText = 'a'.repeat(300);
        const user = validUser();
        user.firstName = longText;
        user.lastName  = longText;
        await registerPage.fillUserSection(user);
        await registerPage.fillCompanySection(validCompany());
        await registerPage.expectSubmitDisabled();
    });

    test('TC-R-029: should not execute XSS in company name field', async ({ page }) => {
        page.on('dialog', dialog => {
            throw new Error(`XSS detected: ${dialog.message()}`);
        });
        await registerPage.fillUserSection(validUser());
        await registerPage.fillCompanySection({
            companyName: "<script>alert('xss')</script>",
        });
        const bodyContent = await page.locator('body').innerHTML();
        expect(bodyContent).not.toContain("<script>alert('xss')</script>");
    });
    test('TC-R-030: position field should accept special characters', async () => {
    const user = validUser();
    user.position = '!@#$%^&*()';
    await registerPage.fillUserSection(user);
    await expect(registerPage.positionInput).toHaveValue('!@#$%^&*()');
});
test('TC-R-031: company name should accept special characters', async () => {
    await registerPage.fillUserSection(validUser());
    await registerPage.fillCompanySection({ companyName: 'Tech & Co. (2024)' });
    await expect(registerPage.companyNameInput).toHaveValue('Tech & Co. (2024)');
});
});
