import { Page, Locator } from '@playwright/test';


export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly invalidCredentialsMessage: Locator;
    readonly forgetPasswordLink: Locator;
    readonly rememberMeCheckbox: Locator;
    readonly createAccountLink: Locator;
    readonly logo: Locator;
    readonly welcomeTitle: Locator;    
    readonly togglePasswordBtn :Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByTestId('email-input');

        this.passwordInput = page.getByTestId('password-input');

        this.loginButton = page.getByTestId('login-submit-button');

        this.rememberMeCheckbox = page.getByTestId('rememberMe-input');

        this.forgetPasswordLink = page.getByTestId('forgot-password-button');
        

        this.createAccountLink = page.getByTestId('register-button');

        this.errorMessage = page.getByTestId('login-error-div');

        this.invalidCredentialsMessage = page.getByTestId('login-error-message-span');

        this.logo = page.locator('img').first();
        
        this.welcomeTitle = page.locator("h1:has-text('Welcome Back')");
        this.togglePasswordBtn =page.getByTestId('toggle-password-visibility-button');
        
    }
    async navigate() {
        await this.page.goto('http://localhost:5173/login');

    }
    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }
    async clickForgetPassword() {
        await this.forgetPasswordLink.click();
    }
    async toggleRememberMe() {
        await this.rememberMeCheckbox.check();
    }
    async clickCreateAccount() {
        await this.createAccountLink.click();
    }
    async togglePassword(){
await this.togglePasswordBtn.click();

    }
}
