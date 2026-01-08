import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login Page Object
 * Demonstrates:
 * - Page-specific locators
 * - Action methods
 * - Inheritance from BasePage
 */
export class LoginPage extends BasePage {
  // Locators using different strategies
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    super(page);
    
    // Different locator strategies
    this.usernameInput = page.locator('#user-name'); // By ID
    this.passwordInput = page.locator('[data-test="password"]'); // By data-test attribute
    this.loginButton = page.locator('input[type="submit"]'); // By CSS selector
    this.errorMessage = page.locator('[data-test="error"]'); // By data-test attribute
    this.logo = page.locator('.login_logo'); // By class
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.navigate('/');
  }

  /**
   * Perform login action
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  /**
   * Check if error message is displayed
   */
  async isErrorDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.errorMessage);
  }

  /**
   * Check if logo is visible
   */
  async isLogoVisible(): Promise<boolean> {
    return await this.isElementVisible(this.logo);
  }

  /**
   * Clear login form
   */
  async clearForm(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  /**
   * Get username field placeholder
   */
  async getUsernamePlaceholder(): Promise<string | null> {
    return await this.usernameInput.getAttribute('placeholder');
  }
}