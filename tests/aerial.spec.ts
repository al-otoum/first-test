import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { ProjectDefinitionPage } from '../Pages/ProjectDefinitionPage';

//Helper
async function loginAndGoToNewProject(page: any) {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('madar_admin@m.com', '12345678');
    await expect(page).toHaveURL(/.*dashboard/);
    await page.getByRole('button', { name: 'projects' }).click();
    await page.getByRole('button', { name: 'New Project' }).click();
    await expect(page.getByText('Create Project')).toBeVisible();
}

//Helpers Deliverables
async function selectDeliverable(page: any, category: string, option: string, format: string) {
    const categoryId = category.toLowerCase().replace(/_/g, '-');
    const optionId   = option.toLowerCase().replace(/_/g, '-');
    const formatId   = format.toLowerCase().replace(/_/g, '-');

    await page.getByTestId(`${categoryId}-deliverable-category-button`).click();
    await page.getByTestId(`${categoryId}-${optionId}-option-button`).click();
    await page.getByTestId(`${categoryId}-${formatId}-format-button`).click();
}

//Positive
test.describe('Aerial Photogrammetry - Positive', () => {
    let projectPage: ProjectDefinitionPage;

    test.beforeEach(async ({ page }) => {
        projectPage = new ProjectDefinitionPage(page);
        await loginAndGoToNewProject(page);
    });

    test('TC-AP-001: should successfully create Aerial project with Orthomosaics deliverable', async ({ page }) => {
        // Step 1 - Project Info
        await page.getByPlaceholder('Enter project name').fill('Aerial Test Project');
        await page.getByPlaceholder('Describe the project').fill('Automated Aerial test');
        await projectPage.clickNextAndVerify();

        // Step 2 - Select Service
        await expect(page.getByText('Select the service for this project')).toBeVisible();
        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        // Step 3 - Deliverables
        await expect(page.getByTestId('deliverables-step-div')).toBeVisible();
        await selectDeliverable(page, 'orthomosaics', 'true-ortho-dsm', 'tiff');
        await projectPage.clickNextAndVerify();

        // Step 4 - GSD & Accuracy
        await expect(page.getByTestId('gsd-accuracy-step-div')).toBeVisible();
await page.getByTestId('standard-gsd-accuracy-button').click();
        await projectPage.clickNextAndVerify();

        // Step 5 - Confirm
        await expect(page.getByText('Summary & Confirm')).toBeVisible();
        await page.getByTestId('confirm-create-project-button').click();
        await expect(page).toHaveURL(/.*projects/);
    });

    test('TC-AP-002: should create Aerial project with Elevation Models deliverable', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Elevation Models Project');
        await page.getByPlaceholder('Describe the project').fill('Elevation test');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await selectDeliverable(page, 'elevation-models', 'dsm', 'tiff');
        await projectPage.clickNextAndVerify();

await page.getByTestId('survey-grade-gsd-accuracy-button').click();
        await projectPage.clickNextAndVerify();

        await page.getByTestId('confirm-create-project-button').click();
        await expect(page).toHaveURL(/.*projects/);
    });

    test('TC-AP-003: should create Aerial project with Point Clouds deliverable', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Point Cloud Project');
        await page.getByPlaceholder('Describe the project').fill('Point cloud test');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await selectDeliverable(page, 'point-clouds', 'standard-point-cloud', 'las');
        await projectPage.clickNextAndVerify();

await page.getByTestId('high-precision-gsd-accuracy-button').click();
        await projectPage.clickNextAndVerify();

        await page.getByTestId('confirm-create-project-button').click();
        await expect(page).toHaveURL(/.*projects/);
    });

    test('TC-AP-004: should create Aerial project with multiple deliverables', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Multi Deliverable Project');
        await page.getByPlaceholder('Describe the project').fill('Multiple deliverables test');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await selectDeliverable(page, 'orthomosaics', 'true-ortho-dsm', 'tiff');
        await selectDeliverable(page, 'point-clouds', 'standard-point-cloud', 'las');
        await projectPage.clickNextAndVerify();

await page.getByTestId('standard-gsd-accuracy-button').click();
        await projectPage.clickNextAndVerify();

        await page.getByTestId('confirm-create-project-button').click();
        await expect(page).toHaveURL(/.*projects/);
    });
});



//Negative
test.describe('Aerial Photogrammetry - Negative', () => {
    let projectPage: ProjectDefinitionPage;

    test.beforeEach(async ({ page }) => {
        projectPage = new ProjectDefinitionPage(page);
        await loginAndGoToNewProject(page);
    });
//empty name
    test('TC-AP-005: should not proceed from step 1 without project name', async ({ page }) => {
        await page.getByPlaceholder('Describe the project').fill('desc only');
        const nextButton = page.getByTestId('next-step-button');
        await expect(nextButton).toBeDisabled();
    });
    //empty describe

    test('TC-AP-006: should not proceed from step 1 without description', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Name only');
        const nextButton = page.getByTestId('next-step-button');
        await expect(nextButton).toBeDisabled();
    });
    //without selection deliverable 

    test('TC-AP-007: should show validation message when no deliverable selected', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Validation Test');
        await page.getByPlaceholder('Describe the project').fill('Validation test desc');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await expect(page.getByTestId('deliverables-step-div')).toBeVisible();
        const nextButton = page.getByTestId('next-step-button');
        await expect(nextButton).toBeDisabled();

        await expect(page.getByTestId('deliverables-validation-message-paragraph'))
            .toContainText('Select at least one deliverable category');
    });
        //without selection option 


    test('TC-AP-008: should show validation when category selected but no option or format', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Partial Selection Test');
        await page.getByPlaceholder('Describe the project').fill('Partial test desc');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await page.getByTestId('orthomosaics-deliverable-category-button').click();
        const nextButton = page.getByTestId('next-step-button');
        await expect(nextButton).toBeDisabled();

        await expect(page.getByTestId('deliverables-validation-message-paragraph'))
            .toContainText('choose at least one option and at least one output format');
    });
        //without selection gsd


    test('TC-AP-009: should not proceed from GSD step without selecting accuracy', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('GSD Validation Test');
        await page.getByPlaceholder('Describe the project').fill('GSD test desc');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await selectDeliverable(page, 'orthomosaics', 'true-ortho-dsm', 'tiff');
        await projectPage.clickNextAndVerify();

        await expect(page.getByTestId('gsd-accuracy-step-div')).toBeVisible();
        const nextButton = page.getByTestId('next-step-button');
        await expect(nextButton).toBeDisabled();
    });
});

//Navigation
test.describe('Aerial Photogrammetry - Navigation', () => {
    let projectPage: ProjectDefinitionPage;

    test.beforeEach(async ({ page }) => {
        projectPage = new ProjectDefinitionPage(page);
        await loginAndGoToNewProject(page);
    });
       test('TC-AP-010b: should navigate back from Deliverables step to Select Service', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Nav Test');
        await page.getByPlaceholder('Describe the project').fill('Nav test desc');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await expect(page.getByTestId('deliverables-step-div')).toBeVisible();
        await page.getByTestId('previous-step-button').click();
        await expect(page.getByText('Select the service for this project')).toBeVisible();
       });
    });
    //Navigation
test.describe('Aerial Photogrammetry - Navigation', () => {
    let projectPage: ProjectDefinitionPage;

    test.beforeEach(async ({ page }) => {
        projectPage = new ProjectDefinitionPage(page);
        await loginAndGoToNewProject(page);
    });

    test('TC-AP-010: should navigate back from Deliverables step to Select Service', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('Nav Test');
        await page.getByPlaceholder('Describe the project').fill('Nav test desc');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await expect(page.getByTestId('deliverables-step-div')).toBeVisible();
        await page.getByTestId('previous-step-button').click();
        await expect(page.getByText('Select the service for this project')).toBeVisible();
    });

    test('TC-AP-011: should navigate back from GSD step to Deliverables step', async ({ page }) => {
        await page.getByPlaceholder('Enter project name').fill('GSD Nav Test');
        await page.getByPlaceholder('Describe the project').fill('GSD nav desc');
        await projectPage.clickNextAndVerify();

        await page.getByText('Aerial Photogrammetry').click();
        await projectPage.clickNextAndVerify();

        await selectDeliverable(page, 'orthomosaics', 'true-ortho-dsm', 'tiff');
        await projectPage.clickNextAndVerify();

        await expect(page.getByTestId('gsd-accuracy-step-div')).toBeVisible();
        await page.getByTestId('previous-step-button').click();
        await expect(page.getByTestId('deliverables-step-div')).toBeVisible();
    });

    test('TC-AP-012: should cancel and return to projects list', async ({ page }) => {
        await page.getByTestId('cancel-project-creation-button').click();
        await expect(page).toHaveURL(/.*projects/);
    });
});