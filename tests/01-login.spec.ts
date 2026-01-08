import { test, expect } from '../fixtures/customFixtures';
import { TestData } from '../fixtures/testData';
import { Logger } from '../utils/helpers';

/**
 * Login Test Suite
 * Demonstrates:
 * - Basic test structure
 * - Positive and negative testing
 * - Assertions
 * - Test hooks
 * - Custom fixtures usage
 */

test.describe('Login Functionality', () => {
  
  // Before each test hook
  test.beforeEach(async ({ loginPage }) => {
    Logger.info('Navigating to login page');
    await loginPage.goto();
  });

  // After each test hook
  test.afterEach(async ({ page }) => {
    Logger.info('Test completed');
  });

  test('should successfully login with valid credentials', async ({ loginPage, page }) => {
    // Arrange
    const { username, password } = TestData.validUsers.standard;
    Logger.info(`Attempting login with user: ${username}`);

    // Act
    await loginPage.login(username, password);

    // Assert
    await expect(page).toHaveURL(/.*inventory.html/);
    Logger.info('Login successful');
  });

  test('should display error for locked out user', async ({ loginPage }) => {
    // Arrange
    const { username, password, expectedError } = TestData.invalidUsers.lockedOut;

    // Act
    await loginPage.login(username, password);

    // Assert
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(expectedError);
    Logger.info('Locked out user validation successful');
  });

  test('should display error for invalid credentials', async ({ loginPage }) => {
    // Arrange
    const { username, password, expectedError } = TestData.invalidUsers.invalidCredentials;

    // Act
    await loginPage.login(username, password);

    // Assert
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(expectedError);
  });

  test('should display error for empty username', async ({ loginPage }) => {
    // Arrange
    const { username, password, expectedError } = TestData.invalidUsers.emptyUsername;

    // Act
    await loginPage.login(username, password);

    // Assert
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(expectedError);
  });

  test('should display error for empty password', async ({ loginPage }) => {
    // Arrange
    const { username, password, expectedError } = TestData.invalidUsers.emptyPassword;

    // Act
    await loginPage.login(username, password);

    // Assert
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(expectedError);
  });

  test('should verify login page elements', async ({ loginPage }) => {
    // Assert multiple elements
    await expect(loginPage.logo).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    
    // Verify attributes
    await expect(loginPage.usernameInput).toHaveAttribute('placeholder', 'Username');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('should clear login form', async ({ loginPage }) => {
    // Fill form
    await loginPage.usernameInput.fill('test_user');
    await loginPage.passwordInput.fill('test_pass');

    // Clear form
    await loginPage.clearForm();

    // Verify cleared
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');
  });
});