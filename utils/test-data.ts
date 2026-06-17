/**
 * Generates unique test data so registration tests don't collide
 * on unique constraints (email) across multiple runs.
 */
export function generateUniqueEmail(prefix = 'qa.user'): string {
  const timestamp = Date.now();
  return `${prefix}.${timestamp}@example.com`;
}

export function validRegisterUser(emailOverride?: string) {
  return {
    firstName: 'Ahmad',
    lastName: 'Tester',
    position: 'QA Engineer',
    workEmail: emailOverride || generateUniqueEmail(),
    password: 'StrongPass@123',
    confirmPassword: 'StrongPass@123',
    phoneNumber: '0599999999',
  };
}

export function validRegisterCompany() {
  return {
    companyName: `Geo Test Co ${Date.now()}`,
    businessType: 'Software Development',
    website: 'https://example.com',
    street: 'Main Street 12',
    city: 'Ramallah',
    state: 'West Bank',
    zipCode: '00972',
    country: 'Palestine',
  };
}

export const VALID_LOGIN_CREDENTIALS = {
  email:'client@m.com',
  password:'12345678',
  
};

export const PROJECT_SETUP = {
  projectName: `Automated Test Project ${Date.now()}`,
  description: 'This project was created automatically by a Playwright E2E test.',
};

export const PLANT_INFO = {
  plantType: 'GROUND_MOUNTED' as const,
  mountingType: 'FIXED' as const,
  installedCapacity: '5.5',
};

export const MODULE_DETAILS = {
  manufacturer: 'LONGi',
  panelType: 'HALF_CUT' as const,
  moduleWidth: '1134',
  moduleHeight: '2278',
};

// Aerial Photogrammetry path 
export const PROJECT_SETUP_AERIAL = {
  projectName: `Aerial Photogrammetry Project ${Date.now()}`,
  description: 'Automated E2E test project for the Aerial Photogrammetry service path.',
};

export const AERIAL_DELIVERABLE = {
  category: 'ORTHOMOSAICS',
  optionId: 'TRUE_ORTHO_DSM',
  formatId: 'TIFF',
};

export const AERIAL_GSD_ACCURACY = 'SURVEY_GRADE' as const;