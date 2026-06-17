import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { ProjectDefinitionPage } from '../Pages/ProjectDefinitionPage';

//Helper: login + navigate to New Project 
async function loginAndGoToNewProject(page: any) {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('madar_admin@m.com', '12345678');
    await expect(page).toHaveURL(/.*dashboard/);
    await page.getByRole('button', { name: 'projects' }).click();
    await page.getByRole('button', { name: 'New Project' }).click();
    await expect(page.getByText('Create Project')).toBeVisible();
}

// Positive 
test.describe('PV Solar - Positive', () => {
    let projectPage: ProjectDefinitionPage;

    test.beforeEach(async ({ page }) => {
        projectPage = new ProjectDefinitionPage(page);
        await loginAndGoToNewProject(page);
        await expect(page.getByPlaceholder('Enter project name')).toBeVisible();
    });

    test('TC-PV-001: should successfully create a PV Solar project with all steps', async ({ page }) => {
        // Step 1 - Project Info
        await page.getByPlaceholder('Enter project name').fill('PV Test Project');
        await page.getByPlaceholder('Describe the project').fill('Automated PV Solar test');
        await projectPage.clickNextAndVerify();

        // Step 2 - Select Service
        await expect(page.getByText('Select the service for this project')).toBeVisible();
        await page.getByText('PV Solar Inspection').click();
        await projectPage.clickNextAndVerify();

        // Step 3 - Plant Info
        await expect(page.getByText('Follow the steps below to submit your request')).toBeVisible();
        await projectPage.selectPlantType('Ground-Mounted');
        await projectPage.selectMountingType('Fixed');
        await projectPage.fillInstalledCapacity('0.23');
        await projectPage.clickNextAndVerify();

        // Step 4 - Module Details
        await projectPage.fillManufacturerDetails('LONGi');
        await projectPage.selectPanelType('Half-Cut');
        await projectPage.fillModuleDimension('1134', '2278');
        await projectPage.clickNextToSummary();

        // Step 5 - Confirm
        await projectPage.clickConfirm();
        await expect(page).toHaveURL(/.*projects/);
    });

    test('TC-PV-002: should create project with Rooftop plant type', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Rooftop PV Project');
        await page.getByPlaceholder('Describe the project').fill('Rooftop test');
        await projectPage.clickNextAndVerify();

        await page.getByText('PV Solar Inspection').click();
        await projectPage.clickNextAndVerify();

        await projectPage.selectPlantType('Rooftop');
        await projectPage.selectMountingType('Fixed');
        await projectPage.fillInstalledCapacity('1.5');
        await projectPage.clickNextAndVerify();

        await projectPage.fillManufacturerDetails('Jinko');
        await projectPage.selectPanelType('Half-Cut');
        await projectPage.fillModuleDimension('1000', '2000');
        await projectPage.clickNextToSummary();

        await projectPage.clickConfirm();
        await expect(page).toHaveURL(/.*projects/);
    });

    test('TC-PV-003: should create project with Tracker mounting type', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Tracker PV Project');
        await page.getByPlaceholder('Describe the project').fill('Tracker mounting test');
        await projectPage.clickNextAndVerify();

        await page.getByText('PV Solar Inspection').click();
        await projectPage.clickNextAndVerify();

        await projectPage.selectPlantType('Ground-Mounted');
        await projectPage.selectMountingType('Tracker');
        await projectPage.fillInstalledCapacity('5.0');
        await projectPage.clickNextAndVerify();

        await projectPage.fillManufacturerDetails('LONGi');
        await projectPage.selectPanelType('Half-Cut');
        await projectPage.fillModuleDimension('1134', '2278');
        await projectPage.clickNextToSummary();

        await projectPage.clickConfirm();
        await expect(page).toHaveURL(/.*projects/);
    });
});

//Negative
test.describe('PV Solar - Negative', () => {
    let projectPage: ProjectDefinitionPage;

    test.beforeEach(async ({ page }) => {
        projectPage = new ProjectDefinitionPage(page);
        await loginAndGoToNewProject(page);
        await page.waitForURL(/.*projects\/create/);
        await page.reload();
        await expect(page.getByPlaceholder('Enter project name')).toBeVisible();
    });

    test('TC-PV-004: should not proceed from step 1 without project name', async ({ page }) => {
        await page.getByPlaceholder('Describe the project').fill('desc only');
        const nextButton = page.getByRole('button', { name: 'Next' });
        await expect(nextButton).toBeDisabled();
    });

    test('TC-PV-005: should not proceed from step 1 without description', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Name only');
        const nextButton = page.getByRole('button', { name: 'Next' });
        await expect(nextButton).toBeDisabled();
    });

test('TC-PV-006: should require service selection before proceeding', async ({ page }) => {
    await page.getByPlaceholder('Enter project name').fill('Test Project');
    await page.getByPlaceholder('Describe the project').fill('Test desc');
    await projectPage.clickNextAndVerify();

    await expect(page.getByText('Select the service for this project')).toBeVisible();
    await expect(page.getByText('PV Solar Inspection')).toBeVisible();
    await expect(page.getByText('Aerial Photogrammetry')).toBeVisible();
});

    test('TC-PV-007: should not proceed from Plant Info step without filling capacity', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Test Project');
        await page.getByPlaceholder('Describe the project').fill('Test desc');
        await projectPage.clickNextAndVerify();

        await page.getByText('PV Solar Inspection').click();
        await projectPage.clickNextAndVerify();

        await projectPage.selectPlantType('Ground-Mounted');
        await projectPage.selectMountingType('Fixed');
        const nextButton = page.getByRole('button', { name: 'Next' });
        await expect(nextButton).toBeDisabled();
    });
});

//Navigation 
test.describe('PV Solar - Navigation', () => {
    let projectPage: ProjectDefinitionPage;

    test.beforeEach(async ({ page }) => {
        projectPage = new ProjectDefinitionPage(page);
        await loginAndGoToNewProject(page);
    });
test('TC-PV-008: should navigate back from step 2 to step 1', async ({ page }) => {
    await page.getByPlaceholder('Enter project name').fill('Test Project');
    await page.getByPlaceholder('Describe the project').fill('Test desc');
    await projectPage.clickNextAndVerify();

    await expect(page.getByText('Select the service for this project')).toBeVisible();
await page.getByTestId('previous-step-button').click();
    await expect(page.getByPlaceholder('Enter project name')).toBeVisible();
});

test('TC-PV-009: should preserve project name when navigating back', async ({ page }) => {
    const projectName = `Preserved ${Date.now()}`;
    await page.getByPlaceholder('Enter project name').fill(projectName);
    await page.getByPlaceholder('Describe the project').fill('Test desc');
    await projectPage.clickNextAndVerify();

await page.getByTestId('previous-step-button').click();
    await expect(page.getByPlaceholder('Enter project name')).toHaveValue(projectName);
});

    test('TC-PV-010: should cancel project creation and return to projects list', async ({ page }) => {
await page.getByTestId('cancel-project-creation-button').click();
        await expect(page).toHaveURL(/.*projects/);
    });
});