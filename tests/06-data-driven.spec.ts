import { test, expect } from '@playwright/test';
import { TestData } from '../fixtures/testData';

/**
 * Data-Driven Testing
 * Demonstrates:
 * - Parameterized tests
 * - Testing with multiple data sets
 * - Test.describe.parallel for faster execution
 */

// Test data for data-driven tests
const invalidLoginData = [
  {
    name: 'locked out user',
    ...TestData.invalidUsers.lockedOut
  },
  {
    name: 'invalid credentials',
    ...TestData.invalidUsers.invalidCredentials
  },
  {
    name: 'empty username',
    ...TestData.invalidUsers.emptyUsername
  },
  {
    name: 'empty password',
    ...TestData.invalidUsers.emptyPassword
  }
];

const productData = [
  { name: TestData.products.backpack },
  { name: TestData.products.bikeLight },
  { name: TestData.products.boltTshirt },
  { name: TestData.products.fleeceJacket }
];

test.describe('Data-Driven Testing - Invalid Login Scenarios', () => {
  
  // Run tests in parallel for faster execution
  test.describe.configure({ mode: 'parallel' });

  for (const data of invalidLoginData) {
    test(`should show error for ${data.name}`, async ({ page }) => {
      // Navigate to login page
      await page.goto('https://www.saucedemo.com/');
      
      // Attempt login
      await page.locator('#user-name').fill(data.username);
      await page.locator('#password').fill(data.password);
      await page.locator('#login-button').click();
      
      // Verify error
      const errorMessage = page.locator('[data-test="error"]');
      await expect(errorMessage).toBeVisible();
      await expect(errorMessage).toContainText(data.expectedError);
    });
  }
});

test.describe('Data-Driven Testing - Product Operations', () => {
  
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(TestData.validUsers.standard.username);
    await page.locator('#password').fill(TestData.validUsers.standard.password);
    await page.locator('#login-button').click();
    await page.waitForURL('**/inventory.html');
  });

  for (const product of productData) {
    test(`should add ${product.name} to cart`, async ({ page }) => {
      // Find and add product
      const productItem = page.locator('.inventory_item', { hasText: product.name });
      const addButton = productItem.locator('button[class*="btn_inventory"]');
      await addButton.click();
      
      // Verify cart badge
      const cartBadge = page.locator('.shopping_cart_badge');
      await expect(cartBadge).toBeVisible();
      await expect(cartBadge).toHaveText('1');
      
      // Verify button changed to Remove
      const removeButton = productItem.locator('button[class*="btn_secondary"]');
      await expect(removeButton).toBeVisible();
    });
  }
});

/**
 * Using test.describe.parallel for independent tests
 */
test.describe.parallel('Data-Driven Testing - Parallel Execution', () => {
  
  const users = [
    TestData.validUsers.standard,
    TestData.validUsers.problemUser,
    TestData.validUsers.performanceGlitch
  ];

  for (const user of users) {
    test(`should login successfully with ${user.username}`, async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator('#user-name').fill(user.username);
      await page.locator('#password').fill(user.password);
      await page.locator('#login-button').click();
      
      // Verify successful login
      await expect(page).toHaveURL(/.*inventory.html/);
      await expect(page.locator('.title')).toHaveText('Products');
    });
  }
});

/**
 * CSV-like data structure for testing
 */
test.describe('Data-Driven Testing - Structured Data', () => {
  
  const checkoutDataSet = [
    { firstName: 'John', lastName: 'Doe', postalCode: '12345' },
    { firstName: 'Jane', lastName: 'Smith', postalCode: '67890' },
    { firstName: 'Bob', lastName: 'Johnson', postalCode: '11111' },
    { firstName: 'Alice', lastName: 'Williams', postalCode: '22222' }
  ];

  test.beforeEach(async ({ page }) => {
    // Setup: Login and add product
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(TestData.validUsers.standard.username);
    await page.locator('#password').fill(TestData.validUsers.standard.password);
    await page.locator('#login-button').click();
    await page.waitForURL('**/inventory.html');
    
    // Add product to cart
    await page.locator('button[class*="btn_inventory"]').first().click();
    
    // Navigate to checkout
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();
  });

  for (let i = 0; i < checkoutDataSet.length; i++) {
    const data = checkoutDataSet[i];
    
    test(`should complete checkout with data set ${i + 1}`, async ({ page }) => {
      // Fill checkout form
      await page.locator('#first-name').fill(data.firstName);
      await page.locator('#last-name').fill(data.lastName);
      await page.locator('#postal-code').fill(data.postalCode);
      await page.locator('#continue').click();
      
      // Verify navigation to overview
      await expect(page).toHaveURL(/.*checkout-step-two.html/);
      
      // Complete checkout
      await page.locator('#finish').click();
      
      // Verify completion
      await expect(page).toHaveURL(/.*checkout-complete.html/);
      await expect(page.locator('.complete-header')).toContainText('Thank you');
    });
  }
});

/**
 * Dynamic test generation based on page content
 */
test.describe('Data-Driven Testing - Dynamic Test Generation', () => {
  
  test('should test all products dynamically', async ({ page }) => {
    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(TestData.validUsers.standard.username);
    await page.locator('#password').fill(TestData.validUsers.standard.password);
    await page.locator('#login-button').click();
    await page.waitForURL('**/inventory.html');
    
    // Get all product names dynamically
    const productNames = await page.locator('.inventory_item_name').allTextContents();
    
    // Test each product
    for (const productName of productNames) {
      const productItem = page.locator('.inventory_item', { hasText: productName });
      const addButton = productItem.locator('button[class*="btn_inventory"]');
      
      // Add to cart
      await addButton.click();
      
      // Verify added
      const removeButton = productItem.locator('button[class*="btn_secondary"]');
      await expect(removeButton).toBeVisible();
      
      // Remove from cart for next iteration
      await removeButton.click();
    }
  });
});