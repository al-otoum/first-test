
import { Page } from '@playwright/test';

const roleEmails: { [key: string]: string } = {
  'CLIENT': 'client@m.com',
  'SALES_REPRESENTATIVE': 'sales_representative@m.com',
  'DATA_ANALYST': 'data_analyst@m.com',
  'OPERATION_ADMIN': 'operation_admin@m.com',
  'FIELD_OPERATOR': 'field_operator@m.com'
};

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async loginAs(role: 'CLIENT' | 'SALES_REPRESENTATIVE' | 'DATA_ANALYST' | 'OPERATION_ADMIN' | 'FIELD_OPERATOR') {
    await this.page.goto('/login');
    
    const email = roleEmails[role];
    
    await this.page.fill('input[type="email"]', email);
    await this.page.fill('input[type="password"]', 'Password123!');
    await this.page.click('button[type="submit"]');

  }
}