import { test, expect } from '../fixtures/customFixtures';
import { TestData } from '../fixtures/testData';
import { Logger } from '../utils/helpers';

/**
 * Shopping Cart Test Suite
 * Demonstrates:
 * - Cart operations
 * - Item management
 * - Navigation flows
 */

test.describe('Shopping Cart Functionality', () => {
  
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    // Login and add items to cart
    await loginPage.goto();
    await loginPage.login(
      TestData.validUsers.standard.username,
      TestData.validUsers.standard.password
    );
    
    // Add some products
    await inventoryPage.addProductToCart(TestData.products.backpack);
    await inventoryPage.addProductToCart(TestData.products.bikeLight);
    
    // Navigate to cart
    await inventoryPage.openCart();
  });

  test('should display cart items correctly', async ({ cartPage }) => {
    // Verify cart items count
    const itemCount = await cartPage.getCartItemsCount();
    expect(itemCount).toBe(2);
    
    // Verify item names
    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames).toContain(TestData.products.backpack);
    expect(itemNames).toContain(TestData.products.bikeLight);
    
    Logger.info(`Cart contains ${itemCount} items`);
  });

  test('should remove item from cart', async ({ cartPage }) => {
    // Initial count
    let itemCount = await cartPage.getCartItemsCount();
    expect(itemCount).toBe(2);
    
    // Remove one item
    await cartPage.removeItemByName(TestData.products.backpack);
    
    // Verify count decreased
    itemCount = await cartPage.getCartItemsCount();
    expect(itemCount).toBe(1);
    
    // Verify correct item removed
    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames).not.toContain(TestData.products.backpack);
    expect(itemNames).toContain(TestData.products.bikeLight);
  });

  test('should remove all items from cart', async ({ cartPage }) => {
    // Remove all items
    await cartPage.removeItemByName(TestData.products.backpack);
    await cartPage.removeItemByName(TestData.products.bikeLight);
    
    // Verify cart is empty
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
    
    Logger.info('Cart is empty');
  });

  test('should continue shopping from cart', async ({ cartPage, page }) => {
    // Click continue shopping
    await cartPage.continueShopping();
    
    // Verify navigation back to inventory
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('should proceed to checkout', async ({ cartPage, page }) => {
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    // Verify navigation to checkout
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('should maintain cart state across pages', async ({ cartPage, inventoryPage, page }) => {
    // Get initial cart items
    const initialItems = await cartPage.getCartItemNames();
    
    // Go back to inventory
    await page.goBack();
    
    // Add another item
    await inventoryPage.addProductToCart(TestData.products.boltTshirt);
    
    // Go back to cart
    await inventoryPage.openCart();
    
    // Verify all items are present
    const currentItems = await cartPage.getCartItemNames();
    expect(currentItems.length).toBe(initialItems.length + 1);
    expect(currentItems).toContain(TestData.products.boltTshirt);
  });
});

/**
 * Empty Cart Test Suite
 */
test.describe('Empty Cart Scenarios', () => {
  
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(
      TestData.validUsers.standard.username,
      TestData.validUsers.standard.password
    );
    await inventoryPage.openCart();
  });

  test('should display empty cart correctly', async ({ cartPage }) => {
    // Verify cart is empty
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
    
    const itemCount = await cartPage.getCartItemsCount();
    expect(itemCount).toBe(0);
  });

  test('should allow checkout with empty cart', async ({ cartPage, page }) => {
    // Try to proceed to checkout even with empty cart
    await cartPage.proceedToCheckout();
    
    // Application allows this - verify navigation
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });
});