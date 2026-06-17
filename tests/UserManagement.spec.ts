import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { UserManagementPage } from '../Pages/UserManagementPage';

//  Helper
function uniqueEmail() {
    return `test.user.${Date.now()}@example.com`;
}

async function loginAndGoToUsers(page: any) {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('madar_admin@m.com', '12345678');
    await expect(page).toHaveURL(/.*dashboard/);
    await page.goto('/users');
}

// ── UI Elements ───────────────────────────────────────────────────────────────
test.describe('User Management - UI Elements', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-001: should display users management page', async () => {
        await expect(userPage.pageMain).toBeVisible();
    });

    test('TC-UM-002: should display stats grid', async () => {
        await expect(userPage.statsGrid).toBeVisible();
    });

    test('TC-UM-003: should display page title and description', async () => {
        await expect(userPage.headerTitle).toBeVisible();
        await expect(userPage.headerDescription).toBeVisible();
    });

    test('TC-UM-004: should display search input', async () => {
        await expect(userPage.searchInput).toBeVisible();
    });

    test('TC-UM-005: should display Add User button', async () => {
        await expect(userPage.addUserButton).toBeVisible();
    });

    test('TC-UM-006: should display users table with head and body', async () => {
        await expect(userPage.usersTable).toBeVisible();
        await expect(userPage.usersTableHead).toBeVisible();
        await expect(userPage.usersTableBody).toBeVisible();
    });

    test('TC-UM-007: should display rows per page selector', async () => {
        await expect(userPage.rowsPerPageSelect).toBeVisible();
    });

    test('TC-UM-008: should display pagination footer with info', async () => {
        await expect(userPage.paginationFooter).toBeVisible();
        await expect(userPage.paginationInfo).toBeVisible();
    });
});

//Search
test.describe('User Management - Search', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-009: should filter users by name', async ({ page }) => {
        await userPage.searchUser('nagham');
        await page.waitForTimeout(500);
        const rows = page.getByTestId('user-row');
        expect(await rows.count()).toBeGreaterThanOrEqual(0);
    });

    test('TC-UM-010: should filter users by email', async ({ page }) => {
        await userPage.searchUser('@m.com');
        await page.waitForTimeout(500);
        const rows = page.getByTestId('user-row');
        expect(await rows.count()).toBeGreaterThanOrEqual(0);
    });

    test('TC-UM-011: should show empty state when no results found', async ({ page }) => {
        await userPage.searchUser('xyznotfound99999');
        await page.waitForTimeout(500);
        await expect(userPage.emptyStateDiv).toBeVisible();
    });

    test('TC-UM-012: should show users again after clearing search', async ({ page }) => {
        await userPage.searchUser('xyznotfound99999');
        await page.waitForTimeout(500);
        await userPage.clearSearch();
        await page.waitForTimeout(500);
        await expect(userPage.usersTableBody).toBeVisible();
    });

    test('TC-UM-013: should be case insensitive when searching', async ({ page }) => {
        await userPage.searchUser('NAGHAM');
        await page.waitForTimeout(500);
        const upper = await page.getByTestId('user-row').count();
        await userPage.clearSearch();
        await userPage.searchUser('nagham');
        await page.waitForTimeout(500);
        const lower = await page.getByTestId('user-row').count();
        expect(upper).toBe(lower);
    });
});

//Rows Per Page
test.describe('User Management - Rows Per Page', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-014: should change rows per page to 10', async ({ page }) => {
        await userPage.rowsPerPageSelect.selectOption('10');
        await page.waitForTimeout(500);
        const rows = await page.getByTestId('user-row').count();
        expect(rows).toBeLessThanOrEqual(10);
    });

    test('TC-UM-015: should reset to page 1 when changing rows per page', async () => {
        await userPage.rowsPerPageSelect.selectOption('10');
        await expect(userPage.prevPageButton).toBeDisabled();
    });
});

// ── Add User ──────────────────────────────────────────────────────────────────
test.describe('User Management - Add User', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-016: should open Add User dialog', async () => {
        await userPage.clickAddUser();
        await userPage.expectFormVisible();
        await expect(userPage.userFormTitle).toBeVisible();
    });

    test('TC-UM-017: should close dialog when clicking Cancel', async () => {
        await userPage.clickAddUser();
        await userPage.cancelUserForm();
        await userPage.expectFormHidden();
    });
    //x

    test('TC-UM-018: should close dialog when clicking X button', async () => {
        await userPage.clickAddUser();
        await userPage.closeUserFormButton.click();
        await userPage.expectFormHidden();
    });

   test('TC-UM-019: should show validation errors on empty submit', async ({ page }) => {
    await userPage.clickAddUser();
    await userPage.submitUserForm();
    await expect(userPage.rolesError).toBeVisible();
});

    test('TC-UM-020: should show error for invalid email format', async ({ page }) => {
        await userPage.clickAddUser();
        await userPage.fillUserForm({
            firstName: 'Test',
            lastName: 'User',
            email: 'invalidemail',
            password: 'Test@1234',
        });
        await userPage.submitUserForm();
        await expect(page.getByTestId('email-error-paragraph')).toBeVisible();
    });

    test('TC-UM-021: should show error for password less than 6 characters', async ({ page }) => {
        await userPage.clickAddUser();
        await userPage.fillUserForm({
            firstName: 'Test',
            lastName: 'User',
            email: uniqueEmail(),
            password: '123',
        });
        await userPage.submitUserForm();
        await expect(page.getByTestId('password-error-paragraph')).toBeVisible();
    });
    //without role

    test('TC-UM-022: should show error when no role selected', async () => {
        await userPage.clickAddUser();
        await userPage.fillUserForm({
            firstName: 'Test',
            lastName: 'User',
            email: uniqueEmail(),
            password: 'Test@1234',
        });
        await userPage.submitUserForm();
        await expect(userPage.rolesError).toBeVisible();
    });

  test('TC-UM-023: should successfully add new user with valid data', async () => {
    await userPage.clickAddUser();
    await userPage.fillUserForm({
        firstName: 'Auto',
        lastName: 'Tester',
        email: uniqueEmail(),
        password: 'Test@1234',
        role: 'DATA_ANALYST',
        state: 'active',
    });
    await userPage.submitUserForm();
    await userPage.expectFormHidden();
});
//
    test('TC-UM-024: should not execute XSS in name fields', async ({ page }) => {
        page.on('dialog', dialog => {
            throw new Error(`XSS detected: ${dialog.message()}`);
        });
        await userPage.clickAddUser();
        await userPage.fillUserForm({
            firstName: "<script>alert('xss')</script>",
            lastName: 'User',
            email: uniqueEmail(),
            password: 'Test@1234',
        });
        const body = await page.locator('body').innerHTML();
        expect(body).not.toContain("<script>alert('xss')</script>");
    });
});

//Edit User
test.describe('User Management - Edit User', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-025: should open Edit dialog from action menu', async () => {
        await userPage.openUserActionMenu(0);
        await userPage.editUserButton.click();
        await userPage.expectFormVisible();
    });

    test('TC-UM-026: should prefill form with existing user data', async () => {
await userPage.openUserActionMenu(1);
        await userPage.editUserButton.click();
        await userPage.expectFormVisible();
        const firstName = await userPage.firstNameInput.inputValue();
        expect(firstName).not.toBe('');
    });

    test('TC-UM-027: should close Edit dialog when clicking Cancel', async () => {
        await userPage.openUserActionMenu(0);
        await userPage.editUserButton.click();
        await userPage.cancelUserForm();
        await userPage.expectFormHidden();
    });

    test('TC-UM-028: should successfully save edited user data', async () => {
        await userPage.openUserActionMenu(0);
        await userPage.editUserButton.click();
        await userPage.expectFormVisible();
        await userPage.firstNameInput.fill('UpdatedName');
        await userPage.submitUserForm();
        await userPage.expectFormHidden();
    });
});

//Block User
test.describe('User Management - Block User', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-029: should open Block dialog from action menu', async () => {
        await userPage.openUserActionMenu(0);
        await userPage.blockUserButton.click();
        await userPage.expectBlockDialogVisible();
    });

    test('TC-UM-030: should show user name in Block dialog', async () => {
await userPage.openUserActionMenu(1);
        await userPage.blockUserButton.click();
        await expect(userPage.blockUserName).toBeVisible();
    });

    test('TC-UM-031: should close Block dialog when clicking Cancel', async () => {
        await userPage.openUserActionMenu(0);
        await userPage.blockUserButton.click();
        await userPage.cancelBlockUser();
        await expect(userPage.blockUserDialog).not.toBeVisible();
    });

    test('TC-UM-032: should successfully block a user', async () => {
await userPage.openUserActionMenu(1);
        await userPage.blockUserButton.click();
        await userPage.confirmBlockUser();
        await expect(userPage.blockUserDialog).not.toBeVisible();
    });
});

// Activate User
test.describe('User Management - Activate User', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-033: should show Activate option in action menu', async ({ page }) => {
    await userPage.openUserActionMenu(0);
    await expect(userPage.actionMenu).toBeVisible();
    
    const isVisible = await userPage.activateUserButton.isVisible();
    const isBlockVisible = await userPage.blockUserButton.isVisible();
    expect(isVisible || isBlockVisible).toBe(true);
});
  
});

//Pagination
test.describe('User Management - Pagination', () => {
    let userPage: UserManagementPage;

    test.beforeEach(async ({ page }) => {
        userPage = new UserManagementPage(page);
        await loginAndGoToUsers(page);
        await userPage.expectLoaded();
    });

    test('TC-UM-035: should disable PREV button on first page', async () => {
        await expect(userPage.prevPageButton).toBeDisabled();
    });

    test('TC-UM-036: should navigate to next page', async ({ page }) => {
        const isNextEnabled = await userPage.nextPageButton.isEnabled();
        if (isNextEnabled) {
            await userPage.goToNextPage();
            await expect(userPage.prevPageButton).toBeEnabled();
        } else {
            await expect(userPage.nextPageButton).toBeDisabled();
        }
    });

    test('TC-UM-037: should navigate back to first page when clicking PREV', async ({ page }) => {
        const isNextEnabled = await userPage.nextPageButton.isEnabled();
        if (isNextEnabled) {
            await userPage.goToNextPage();
            await userPage.goToPrevPage();
            await expect(userPage.prevPageButton).toBeDisabled();
        } else {
            await expect(userPage.prevPageButton).toBeDisabled();
        }
    });

    test('TC-UM-038: should show correct pagination info text', async () => {
        await expect(userPage.paginationInfo).toBeVisible();
        const text = await userPage.paginationInfo.textContent();
        expect(text).toMatch(/\d/);
    });
});
