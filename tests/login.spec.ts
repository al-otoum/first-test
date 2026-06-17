  import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test.describe('Login test cases', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });
    //test positive scenarios

    test('TC-001: successful login with valid credentials and redirection to dashboard', async ({ page }) => {
        await loginPage.login('madar_admin@m.com', '12345678');

        await expect(page).toHaveURL(/.*dashboard/);

    });
    test('TC-002: successful login when email has leading and trailing spaces', async ({ page }) => {
        await loginPage.login('  madar_admin@m.com  ', '12345678');

        await expect(page).toHaveURL(/.*dashboard/);
    });

      test('TC-003: successful login when email is entered in uppercase letters', async ({ page }) => {
        await loginPage.login('MADAR_ADMIN@M.COM', '12345678');
        await expect(page).toHaveURL(/.*dashboard/);
    });
});

//test negative scenarios

test.describe('Login negative test cases', () => {
    let loginPage: LoginPage;
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

        test('TC-004: login failure when password is less than 8 characters and error message display', async ({ page }) => {
        await loginPage.login('client@m.com', '1234');

        await expect(loginPage.errorMessage).toBeVisible();

        await expect(page).toHaveURL(/.*login/);
        });

        test('TC-005: Login failure with invalid password', async ({ page }) => {
        
        await loginPage.login('client@m.com', 'wrongpassword123');
        await expect(loginPage.invalidCredentialsMessage).toBeVisible();
        await expect(page).toHaveURL(/.*login/);
       });


     
     
         test('TC-006: Login failure or block when password exceeds 8 characters', async ({ page }) => {
        await loginPage.login('client@m.com', '123456789012');
        
        await expect(loginPage.invalidCredentialsMessage).toBeVisible();
        await expect(page).toHaveURL(/.*login/);
        await expect(loginPage.errorMessage).toBeVisible();
    });
     
     
            test('TC-007: validation scenario: prevent form submission with invalid email format', async ({ page }) => {
        await loginPage.login('client m.com', '12345678');
        await expect(page).toHaveURL(/.*login/);
    });
        test('TC-008:prevent login with email missing domain',async({ page }) =>{
            await loginPage.login('madar-admin@','12345678');
            await expect(page).toHaveURL(/.*login/);
});
        test('TC-009: login with non-existent email and error message display', async ({ page }) => {
        await loginPage.login('nonexistent@m.com', '12345678');
        await expect(loginPage.invalidCredentialsMessage).toBeVisible();
        await expect(page).toHaveURL(/.*login/);
})
test('TC-010: Browser should block empty field', async ({ page }) => {
    await loginPage.login('', '12345678');
    const message = await loginPage.emailInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    expect(message).not.toBe(''); 
});

test('TC-011: UI should show red border on error', async ({ page }) => {
    await loginPage.emailInput.evaluate((el: HTMLInputElement) => el.setCustomValidity('Required'));
    await loginPage.loginButton.click();
    
    await expect(loginPage.emailInput).toHaveClass(/border-red-500/);
});

test('TC-012: password & email should block empty fields', async ({ page }) => {
    await loginPage.login('', '');
    const message = await loginPage.passwordInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    expect(message).not.toBe('');
});
test('TC-013: password should block empty field', async ({ page }) => {
    await loginPage.login('client@m.com', '');
    const message = await loginPage.passwordInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    expect(message).not.toBe('');
});

//test UI elements and navigation
test.describe('Login UI Elements & Navigation', () => {
     test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
     });
    
    test('TC-014: Forgot password link works', async ({ page }) => {
        await loginPage.forgetPasswordLink.click();
        await expect(page).toHaveURL(/.*forgot-password/);
    });

    test('TC-015: Create account link works', async ({ page }) => {
        await loginPage.createAccountLink.click();
        await expect(page).toHaveURL(/.*register/);
    });

    test('TC-016: verify email field turns red when focused', async ({ page }) => {
const emailField=page.getByTestId('email-input').first();
await emailField.dispatchEvent('focus');
await emailField.click({delay:1000});
    await expect(emailField).toHaveClass(/border-red-500/);
    

});
  test('TC-017: verify password field turns red when focused', async ({ page }) => {
const passwordField=page.getByTestId('password-input').first();
await passwordField.dispatchEvent('focus');
await passwordField.click({delay:1000});

    await expect(passwordField).toHaveClass(/.*border-red-500.*/);
  });

  test.describe('Login - Remember Me & Password Visibility', () => {
    let loginPage: LoginPage;
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
   
});    
  
test('TC-018: Remember me checkbox functionality', async ({ page }) => {
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
    await expect(loginPage.rememberMeCheckbox).not.toBeChecked();
    await loginPage.rememberMeCheckbox.check();
    await expect(loginPage.rememberMeCheckbox).toBeChecked();
    await loginPage.rememberMeCheckbox.uncheck();
    await expect(loginPage.rememberMeCheckbox).not.toBeChecked();

});


     test('TC-019: verify welcome title visibility', async ({ page }) => {

    await expect(loginPage.welcomeTitle).toBeVisible();

    await expect(loginPage.welcomeTitle).toHaveText('Welcome Back');

});

test('TC-020:Password should be masked by default', async ({ page }) => {
//   const loginPage = new LoginPage(page);


  await loginPage.passwordInput.fill('MySecret123');

  await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
});
test('TC-021:Toggle password visibility', async ({ page }) => {
//   const loginPage = new LoginPage(page);

 
  await loginPage.passwordInput.fill('MySecret123');

  await loginPage.togglePassword();
  await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');

  await loginPage.togglePassword();
  await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
});
  });

test.describe('Login security ', () => {
    let loginPage:LoginPage;
    test.beforeEach(async({page})=>{
        loginPage=new LoginPage(page);
    });
test('TC-022: verify max input length', async ({ page }) => {
const longEmail = 'a'.repeat(256) + '@example.com';
const longPassword = 'a'.repeat(256);
await loginPage.login(longEmail,longPassword);
await expect(page).toHaveURL(/.*login/);
await expect(loginPage.errorMessage).toBeVisible();
}); 

test('TC-023: Verify protection against XSS', async ({ page }) => {
  page.on('dialog', dialog => {
    throw new Error(`XSS Vulnerability detected! Alert message: ${dialog.message()}`);
  });

  await loginPage.login("test@example.com<script>alert('xss')</script>", 'password123');

  
  const bodyContent = await page.locator('body').innerHTML();
  expect(bodyContent).not.toContain("<script>alert('xss')</script>");

});
test('TC-024: Verify Account Lockout (Rate Limiting)', async ({ page }) => {
    const maxAttempts = 5;
    // const loginPage = new LoginPage(page);

    for (let i = 0; i < maxAttempts; i++) {
        try {
            console.log(`start attempt number  : ${i + 1}`);
            await loginPage.login("client@m.com", "wrongPassword123");
        } catch (e) {
            console.log(`the attempts ${i + 1} have ended.`);
        }
    }
    


    console.log("the five attempts are complete,now verify the lockout status ...");
    
    const submitButton = page.getByTestId('login-submit-button');
    const body = page.locator('body');

    const isLocked = await submitButton.isDisabled() || await body.textContent().then(text => /locked|attempts|try again/i.test(text || ''));

    if (!isLocked) {
        throw new Error(" test failled: the account is still active and no lockout indicator appeared after five attempts!");
    } else {
        console.log("the account has been successfully locked after five attempts!");
    }
});
});
});
});
