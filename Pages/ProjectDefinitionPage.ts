import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProjectDefinitionPage extends BasePage {
  readonly projectNameInput: Locator;
  readonly projectDescriptionInput: Locator;
  readonly plantTypeDropdown: Locator;
  readonly mountingTypeDropdown: Locator;
  readonly capacityInput: Locator;
  readonly manufacturerInput: Locator;
  readonly moduleWidthInput: Locator;
  readonly moduleHeightInput: Locator;
  readonly nextButton: Locator;
  readonly confirmButton: Locator;
  readonly orthomosaicsCheckbox: Locator;
  readonly dsmOption: Locator;
  readonly dtmOption: Locator;
  readonly tiffFormat: Locator;
  readonly jpgFormat: Locator;
  readonly standardPointOption: Locator;
  readonly classifiedPointOption: Locator;
  readonly lasFormat: Locator;
  readonly lazFormat: Locator;
  readonly xyzFormat: Locator;
  readonly bpcFormat: Locator;
  readonly lasArcGisFormat: Locator;
  readonly vectorProductsCategory: Locator;

  readonly contourLinesOption: Locator;
  readonly dwgFormat: Locator;
  readonly dxfFormat: Locator;
  readonly shpFormat: Locator;
//  readonly clickNextAndVerify: Locator;

  readonly threeDModelsCheckbox: Locator;

  constructor(page: Page) {
    super(page);
//  this. clickNextAndVerify=page.getByRole('button',{name:'Next'})
    this.projectNameInput = page.getByPlaceholder('Enter project name');
    this.projectDescriptionInput = page.getByPlaceholder('Describe the project');
    this.plantTypeDropdown = page.getByLabel('Plant Type');
    this.mountingTypeDropdown = page.getByLabel('Mounting Type');
    this.capacityInput = page.locator('input[inputmode= "decimal"]');
    this.manufacturerInput = page.getByPlaceholder('e.g., LONGi, Jinko...');
    this.moduleWidthInput = page.getByPlaceholder('e.g., 1134 mm');
    this.moduleHeightInput = page.getByPlaceholder('e.g., 2278 mm');
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.confirmButton = page.getByRole('button', { name: 'Confirm & Create' });
    this.orthomosaicsCheckbox = page.getByLabel('Orthomosaics');
    this.threeDModelsCheckbox = page.getByLabel('3D Models');
    this.dsmOption = page.getByRole('button', { name: 'True Orthomosaic (DSM-based)' });
    this.dtmOption = page.getByRole('button', { name: 'Orthomosaic (DTM-based)' });
    this.tiffFormat = page.getByRole('button', { name: '.tiff' });
    this.jpgFormat = page.getByRole('button', { name: '.jpg' });
    this.standardPointOption = page.getByRole('button', { name: 'Standard Point Cloud' });
    this.classifiedPointOption = page.getByRole('button', { name: 'Classified Point Cloud' });
    this.lasFormat = page.getByRole('button', { name: '.las' });
    this.lazFormat = page.getByRole('button', { name: '.laz' });
    this.xyzFormat = page.getByRole('button', { name: '.xyz', exact: true });
    this.bpcFormat = page.getByRole('button', { name: '.bpc', exact: true });
    this.lasArcGisFormat = page.getByRole('button', { name: '.las 1.2 (ArcGIS Pro)', exact: true });
    this.vectorProductsCategory = page.getByRole('button', { name: 'Vector Products' });

    this.contourLinesOption = page.getByRole('button', { name: 'Contour Lines', exact: true });
    this.dwgFormat = page.getByRole('button', { name: '.dwg', exact: true });
    this.dxfFormat = page.getByRole('button', { name: '.dxf', exact: true });
    this.shpFormat = page.getByRole('button', { name: '.shp', exact: true });
  }



  // 3.(Actions)
  async fillBasicInfo(name: string, desc: string) {
  await this.projectNameInput.fill(name);
  await this.projectDescriptionInput.fill(desc);
}

  async selectPlantType(type: string) {
  const selectElement = this.page.locator('select.w-full.rounded-xl').first();

  await selectElement.waitFor({ state: 'visible' });

  const valueMap: Record<string, string> = {
    'Ground-Mounted': 'GROUND_MOUNTED',
    'Rooftop': 'ROOFTOP',
    'Residential': 'RESIDENTIAL',
    'Floating': 'FLOATING'
  }

  await selectElement.selectOption({ value: valueMap[type] });

}
async selectMountingType(type: string) {
  const selectElement = this.page.locator('select.w-full.rounded-xl').nth(1);

  await selectElement.waitFor({ state: 'visible' });

  const valueMap: Record<string, string> = {
    'Fixed': 'FIXED',
    'Tracker': 'TRACKER'
  }

  await selectElement.selectOption({ value: valueMap[type] });
}

async fillInstalledCapacity(capacity: string) {

  await this.capacityInput.waitFor({ state: 'visible' });
  await this.capacityInput.fill(capacity);
}

async clickNextAndVerify() {
  const nextButton = this.page.getByRole('button', { name: 'Next' });

  await expect(nextButton).toBeEnabled();

  await nextButton.click();

}
async fillManufacturerDetails(manufacturer: string) {
    await this.manufacturerInput.fill(manufacturer);
}

async selectPanelType(panelType: string) {
  const panelSelect = this.page.locator('select').filter({ hasText: 'Select panel type' });
  await panelSelect.selectOption({ label: panelType });
}

async fillModuleDimension(width: string, height: string) {
    await this.moduleWidthInput.fill(width);
    await this.moduleHeightInput.fill(height);
}

async clickNextToSummary() {
    await this.page.getByRole('button', { name: 'Next' }).click();
    await expect(this.page.getByText('Summary & Confirm')).toBeVisible();
}

async clickConfirm() {
    await this.confirmButton.waitFor({ state: 'visible' });
    await this.confirmButton.click();
    await this.page.waitForLoadState('networkidle');
}

}
