import { test, expect } from '../fixtures/customFixtures';
import { TestData } from '../fixtures/testData';
import { Logger } from '../utils/helpers';

/**
 * End-to-End Checkout Test Suite
 * Demonstrates:
 * - Complete user flows
 * - Multi-page workflows
 * - Form handling
 * - Order completion
 */

test.describe('Checkout Process - End to End', () => {
  
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    // Complete setup: login and add products
    await loginPage.goto();
    await loginPage.login(
      TestData.validUsers.standard.username,
      TestData.validUsers.standard.password
    );
    
    // Add products to cart
    await inventoryPage.addProductToCart(TestData.products.backpack);
    await inventoryPage.addProductToCart(TestData.products.bikeLight);
    
    // Navigate to cart and checkout
    await inventoryPage.openCart();
  });

  test('should complete full checkout process', async ({ cartPage, checkoutPage, page }) => {
    // Start checkout
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    
    // Fill checkout information
    const { firstName, lastName, postalCode } = TestData.checkout.valid;
    await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    
    // Verify navigation to overview
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    // Verify order summary exists
    const summary = await checkoutPage.getOrderSummary();
    expect(summary.subtotal).toBeTruthy();
    expect(summary.tax).toBeTruthy();
    expect(summary.total).toBeTruthy();
    
    Logger.info(`Order Summary - ${JSON.stringify(summary)}`);
    
    // Complete order
    await checkoutPage.clickFinish();
    
    // Verify completion
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutPage.completeHeader).toBeVisible();
    
    const completionMessage = await checkoutPage.getCompletionMessage();
    expect(completionMessage).toContain('Thank you for your order');
    
    Logger.info('Checkout completed successfully');
  });

  test('should validate order summary calculations', async ({ cartPage, checkoutPage, page }) => {
    // Proceed through checkout
    await cartPage.proceedToCheckout();
    
    const { firstName, lastName, postalCode } = TestData.checkout.valid;
    await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    
    // Get order summary
    const summary = await checkoutPage.getOrderSummary();
    
    // Extract numeric values
    const subtotal = parseFloat(summary.subtotal.replace(/[^0-9.]/g, ''));
    const tax = parseFloat(summary.tax.replace(/[^0-9.]/g, ''));
    const total = parseFloat(summary.total.replace(/[^0-9.]/g, ''));
    
    // Verify calculation (subtotal + tax = total)
    const calculatedTotal = subtotal + tax;
    expect(Math.abs(calculatedTotal - total)).toBeLessThan(0.01); // Allow for rounding
    
    Logger.info(`Subtotal: $${subtotal}, Tax: $${tax}, Total: $${total}`);
  });

  test('should handle checkout with different user information', async ({ cartPage, checkoutPage, page }) => {
    await cartPage.proceedToCheckout();
    
    // Use different checkout data
    const { firstName, lastName, postalCode } = TestData.checkout.anotherValid;
    await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    
    // Verify successful continuation
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    // Complete checkout
    await checkoutPage.clickFinish();
    await expect(page).toHaveURL(/.*checkout-complete.html/);
  });

  test('should require all checkout fields', async ({ cartPage, checkoutPage, page }) => {
    await cartPage.proceedToCheckout();
    
    // Try to continue without filling form
    await checkoutPage.clickContinue();
    
    // Should stay on same page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    
    // Error message should be displayed
    await expect(checkoutPage.errorMessage).toBeVisible();
  });

  test('should complete checkout using helper method', async ({ cartPage, checkoutPage, page }) => {
    await cartPage.proceedToCheckout();
    
    // Use the convenience method
    const { firstName, lastName, postalCode } = TestData.checkout.valid;
    await checkoutPage.completeCheckout(firstName, lastName, postalCode);
    
    // Verify completion
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutPage.completeHeader).toBeVisible();
  });
});

/**
 * Checkout Validation Tests
 */
test.describe('Checkout Form Validation', () => {
  
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(
      TestData.validUsers.standard.username,
      TestData.validUsers.standard.password
    );
    await inventoryPage.addProductToCart(TestData.products.backpack);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test('should require first name', async ({ checkoutPage, page }) => {
    // Fill only last name and postal code
    await checkoutPage.fillCheckoutInformation('', 'Doe', '12345');
    await checkoutPage.clickContinue();
    
    // Verify error
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('should require last name', async ({ checkoutPage, page }) => {
    // Fill only first name and postal code
    await checkoutPage.fillCheckoutInformation('John', '', '12345');
    await checkoutPage.clickContinue();
    
    // Verify error
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('should require postal code', async ({ checkoutPage, page }) => {
    // Fill only first and last name
    await checkoutPage.fillCheckoutInformation('John', 'Doe', '');
    await checkoutPage.clickContinue();
    
    // Verify error
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});