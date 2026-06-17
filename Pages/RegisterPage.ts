import { Page, Locator, expect } from '@playwright/test';

export interface RegisterUserData {
  firstName: string;
  lastName: string;
  position: string;
  workEmail: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
}

export interface RegisterCompanyData {
  companyName: string;
  businessType?: string;
  website?: string;
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export class RegisterPage {
  readonly page: Page;

  //Page-level
  readonly pageRoot: Locator;
  readonly backToHomeButton: Locator;
  readonly goToLoginButton: Locator;
  readonly form: Locator;
  readonly submitButton: Locator;
  readonly errorDiv: Locator;
  readonly notificationSnackbar: Locator;

  // User Section
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly positionInput: Locator;
  readonly workEmailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly passwordToggleButton: Locator;
  readonly confirmPasswordToggleButton: Locator;

  // Company Section
  readonly companyNameInput: Locator;
  readonly businessTypeInput: Locator;
  readonly websiteInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly countryInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageRoot = page.getByTestId('register-page-div');
    this.backToHomeButton = page.getByTestId('back-to-home-button');
    this.goToLoginButton= page.getByTestId('go-to-login-button');
    this.form= page.getByTestId('register-form');
    this.submitButton = page.getByTestId('submit-register-button');
    this.errorDiv = page.getByTestId('register-error-div');
    this.notificationSnackbar = page.getByTestId('notification-snackbar');

    this.firstNameInput = page.getByTestId('firstName-input');
    this.lastNameInput = page.getByTestId('lastName-input');
    this.positionInput = page.getByTestId('position-input');
    this.workEmailInput= page.getByTestId('workEmail-input');
    this.passwordInput = page.getByTestId('password-input');
    this.confirmPasswordInput = page.getByTestId('confirmPassword-input');
    this.phoneNumberInput= page.getByTestId('phoneNumber-input');
    this.passwordToggleButton= page.getByTestId('password-toggle-button');
    this.confirmPasswordToggleButton = page.getByTestId('confirmPassword-toggle-button');
    this.companyNameInput  = page.getByTestId('companyName-input');
    this.businessTypeInput = page.getByTestId('businessType-input');
    this.websiteInput = page.getByTestId('website-input');
    this.streetInput = page.getByTestId('street-input');
    this.cityInput = page.getByTestId('city-input');
    this.stateInput = page.getByTestId('state-input');
    this.zipCodeInput = page.getByTestId('zipCode-input');
    this.countryInput= page.getByTestId('country-input');
  }

  async navigate() {
    await this.page.goto('/register');
  }

  async fillUserSection(data: RegisterUserData) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.positionInput.fill(data.position);
    await this.workEmailInput.fill(data.workEmail);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.confirmPassword);
    await this.phoneNumberInput.fill(data.phoneNumber);
  }

  async fillCompanySection(data: RegisterCompanyData) {
    await this.companyNameInput.fill(data.companyName);
    if (data.businessType)
    await this.businessTypeInput.fill(data.businessType);
    if (data.website) 
    await this.websiteInput.fill(data.website);
    if (data.street) 
    await this.streetInput.fill(data.street);
    if (data.city)  
    await this.cityInput.fill(data.city);
    if (data.state)
    await this.stateInput.fill(data.state);
    if (data.zipCode)
    await this.zipCodeInput.fill(data.zipCode);
    if (data.country)
    await this.countryInput.fill(data.country);
  }

  async togglePasswordVisibility() {
    await this.passwordToggleButton.click();
  }

  async toggleConfirmPasswordVisibility() {
    await this.confirmPasswordToggleButton.click();
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  async clickGoToLogin() {
    await this.goToLoginButton.click();
  }

  async clickBackToHome() {
    await this.backToHomeButton.click();
  }

  async expectLoaded() {
    await expect(this.pageRoot).toBeVisible();
    await expect(this.form).toBeVisible();
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.companyNameInput).toBeVisible();
  }

  async expectSubmitDisabled() {
    await expect(this.submitButton).toBeDisabled();
  }

  async expectSubmitEnabled(timeout = 15_000) {
    await expect(this.submitButton).toBeEnabled({ timeout });
  }

  async expectErrorVisible(message?: string) {
    await expect(this.errorDiv).toBeVisible();
    if (message) await expect(this.errorDiv).toContainText(message);
  }

  async expectRegistrationSuccess() {
    await expect(this.notificationSnackbar).toBeVisible({ timeout: 15_000 });
  }
}