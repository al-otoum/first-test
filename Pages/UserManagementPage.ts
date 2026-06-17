import { Page, Locator, expect } from '@playwright/test';

export class UserManagementPage {
    readonly page: Page;

    // Page
    readonly pageMain: Locator;
    readonly statsGrid: Locator;

    // Header
    readonly usersHeader: Locator;
    readonly headerTitle: Locator;
    readonly headerDescription: Locator;
    readonly searchInput: Locator;
    readonly rowsPerPageSelect: Locator;
    readonly addUserButton: Locator;

    // Table
    readonly usersTable: Locator;
    readonly usersTableHead: Locator;
    readonly usersTableBody: Locator;
    readonly emptyStateDiv: Locator;

    // Action Menu
    readonly actionMenu: Locator;
    readonly activateUserButton: Locator;
    readonly editUserButton: Locator;
    readonly blockUserButton: Locator;

    // User Form Dialog
    readonly userFormDialog: Locator;
    readonly userFormTitle: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly stateSelect: Locator;
    readonly rolesSection: Locator;
    readonly rolesError: Locator;
    readonly submitUserFormButton: Locator;
    readonly cancelUserFormButton: Locator;
    readonly closeUserFormButton: Locator;
    readonly userFormError: Locator;

    // Block Dialog
    readonly blockUserDialog: Locator;
    readonly blockUserName: Locator;
    readonly confirmBlockButton: Locator;
    readonly cancelBlockButton: Locator;

    // Pagination
    readonly paginationFooter: Locator;
    readonly paginationInfo: Locator;
    readonly prevPageButton: Locator;
    readonly nextPageButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Page
        this.pageMain    = page.getByTestId('users-management-page-main');
        this.statsGrid   = page.getByTestId('users-stats-grid-section');

        // Header
        this.usersHeader       = page.getByTestId('users-header');
        this.headerTitle       = page.getByTestId('users-header-title');
        this.headerDescription = page.getByTestId('users-header-description');
        this.searchInput       = page.getByTestId('users-search-input');
        this.rowsPerPageSelect = page.getByTestId('users-rows-per-page-select');
        this.addUserButton     = page.getByTestId('add-user-button');

        // Table
        this.usersTable     = page.getByTestId('users-table');
        this.usersTableHead = page.getByTestId('users-table-head');
        this.usersTableBody = page.getByTestId('users-table-body');
        this.emptyStateDiv  = page.getByTestId('users-empty-state-div');

        // Action Menu
        this.actionMenu         = page.getByTestId('user-action-menu-div');
        this.activateUserButton = page.getByTestId('activate-user-button');
        this.editUserButton     = page.getByTestId('edit-user-button');
        this.blockUserButton    = page.getByTestId('block-user-button');

        // User Form Dialog
        this.userFormDialog      = page.getByTestId('user-form-dialog-div');
        this.userFormTitle       = page.getByTestId('user-form-title-heading');
        this.firstNameInput      = page.getByTestId('first-name-input');
        this.lastNameInput       = page.getByTestId('last-name-input');
        this.emailInput          = page.getByTestId('email-input');
        this.passwordInput       = page.getByTestId('password-input');
        this.stateSelect         = page.getByTestId('state-select');
        this.rolesSection        = page.getByTestId('roles-section-div');
        this.rolesError          = page.getByTestId('roles-error-paragraph');
        this.submitUserFormButton  = page.getByTestId('submit-user-form-button');
        this.cancelUserFormButton  = page.getByTestId('cancel-user-form-button');
        this.closeUserFormButton   = page.getByTestId('close-user-form-button');
        this.userFormError         = page.getByTestId('user-form-error-message-div');

        // Block Dialog
        this.blockUserDialog   = page.getByTestId('block-user-dialog-div');
        this.blockUserName     = page.getByTestId('block-user-name-span');
        this.confirmBlockButton = page.getByTestId('confirm-block-user-button');
        this.cancelBlockButton  = page.getByTestId('cancel-block-user-button');

        // Pagination
        this.paginationFooter = page.getByTestId('users-pagination-footer');
        this.paginationInfo   = page.getByTestId('users-pagination-info-paragraph');
        this.prevPageButton   = page.getByTestId('previous-users-page-button');
        this.nextPageButton   = page.getByTestId('next-users-page-button');
    }

    async navigate() {
        await this.page.goto('/users');
    }

    async searchUser(query: string) {
        await this.searchInput.fill(query);
    }

    async clearSearch() {
        await this.searchInput.clear();
    }

    async clickAddUser() {
        await this.addUserButton.click();
    }

    async fillUserForm(data: {
        firstName?: string;
        lastName?: string;
        email?: string;
        password?: string;
role?: 'MADAR_ADMIN' | 'PROVIDER_ADMIN' | 'DATA_ANALYST' | 'FIELD_OPERATOR' | 'SALES_REPRESENTATIVE';
        state?: string;
    }) {
        if (data.firstName) await this.firstNameInput.fill(data.firstName);
        if (data.lastName)  await this.lastNameInput.fill(data.lastName);
        if (data.email)     await this.emailInput.fill(data.email);
        if (data.password)  await this.passwordInput.fill(data.password);
       if (data.role) {
    const roleTestId = data.role.toLowerCase().replace(/_/g, '-');
    await this.page.getByTestId(`${roleTestId}-role-button`).click();
}
        if (data.state) await this.stateSelect.selectOption(data.state);
    }

    async submitUserForm() {
        await this.submitUserFormButton.click();
    }

    async cancelUserForm() {
        await this.cancelUserFormButton.click();
    }

    async openUserActionMenu(index = 0) {
        await this.page.getByTestId('user-actions-button').nth(index).click();
    }

    async confirmBlockUser() {
        await this.confirmBlockButton.click();
    }

    async cancelBlockUser() {
        await this.cancelBlockButton.click();
    }

    async goToNextPage() {
        await this.nextPageButton.click();
    }

    async goToPrevPage() {
        await this.prevPageButton.click();
    }

    async expectLoaded() {
        await expect(this.pageMain).toBeVisible();
        await expect(this.usersHeader).toBeVisible();
        await expect(this.usersTable).toBeVisible();
    }

    async expectFormVisible() {
        await expect(this.userFormDialog).toBeVisible();
    }

    async expectFormHidden() {
        await expect(this.userFormDialog).not.toBeVisible();
    }

    async expectBlockDialogVisible() {
        await expect(this.blockUserDialog).toBeVisible();
    }
}
