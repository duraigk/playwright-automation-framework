import { test, expect } from '../fixtures/customFixtures';
import { TestData } from '../fixtures/testData';
import { Logger } from '../utils/helpers';

/**
 * Inventory/Products Test Suite
 * Demonstrates:
 * - Working with authenticated state
 * - List operations
 * - Sorting functionality
 * - Dynamic element interaction
 */

test.describe('Inventory Page Functionality', () => {
  
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(
      TestData.validUsers.standard.username,
      TestData.validUsers.standard.password
    );
  });

  test('should display all products on inventory page', async ({ inventoryPage }) => {
    // Verify page title
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    
    // Verify products are displayed
    const productCount = await inventoryPage.getProductCount();
    expect(productCount).toBe(6);
    Logger.info(`Found ${productCount} products`);
  });

  test('should add single product to cart', async ({ inventoryPage }) => {
    // Add product
    await inventoryPage.addProductToCart(TestData.products.backpack);
    
    // Verify cart badge
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(1);
    
    // Verify button changed to Remove
    const isInCart = await inventoryPage.isProductInCart(TestData.products.backpack);
    expect(isInCart).toBe(true);
  });

  test('should add multiple products to cart', async ({ inventoryPage }) => {
    // Add multiple products
    await inventoryPage.addProductToCart(TestData.products.backpack);
    await inventoryPage.addProductToCart(TestData.products.bikeLight);
    await inventoryPage.addProductToCart(TestData.products.boltTshirt);
    
    // Verify cart count
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(3);
    Logger.info(`Added ${cartCount} products to cart`);
  });

  test('should remove product from cart', async ({ inventoryPage }) => {
    // Add product
    await inventoryPage.addProductToCart(TestData.products.backpack);
    let cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(1);
    
    // Remove product
    await inventoryPage.removeProductFromCart(TestData.products.backpack);
    cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(0);
  });

  test('should sort products by name (A to Z)', async ({ inventoryPage }) => {
    // Sort by name ascending
    await inventoryPage.sortBy('az');
    
    // Get product names
    const productNames = await inventoryPage.getAllProductNames();
    
    // Verify sorting
    const sortedNames = [...productNames].sort();
    expect(productNames).toEqual(sortedNames);
    Logger.info('Products sorted A to Z correctly');
  });

  test('should sort products by name (Z to A)', async ({ inventoryPage }) => {
    // Sort by name descending
    await inventoryPage.sortBy('za');
    
    // Get product names
    const productNames = await inventoryPage.getAllProductNames();
    
    // Verify sorting
    const sortedNames = [...productNames].sort().reverse();
    expect(productNames).toEqual(sortedNames);
    Logger.info('Products sorted Z to A correctly');
  });

  test('should sort products by price (Low to High)', async ({ inventoryPage }) => {
    // Sort by price ascending
    await inventoryPage.sortBy('lohi');
    
    // Get product prices
    const prices = await inventoryPage.getAllProductPrices();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
    
    // Verify sorting
    const sortedPrices = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sortedPrices);
    Logger.info('Products sorted by price (Low to High) correctly');
  });

  test('should sort products by price (High to Low)', async ({ inventoryPage }) => {
    // Sort by price descending
    await inventoryPage.sortBy('hilo');
    
    // Get product prices
    const prices = await inventoryPage.getAllProductPrices();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
    
    // Verify sorting
    const sortedPrices = [...numericPrices].sort((a, b) => b - a);
    expect(numericPrices).toEqual(sortedPrices);
    Logger.info('Products sorted by price (High to Low) correctly');
  });

  test('should navigate to cart page', async ({ inventoryPage, page }) => {
    // Open cart
    await inventoryPage.openCart();
    
    // Verify navigation
    await expect(page).toHaveURL(/.*cart.html/);
  });

  test('should get product details', async ({ inventoryPage }) => {
    // Get product price
    const price = await inventoryPage.getProductPrice(TestData.products.backpack);
    
    // Verify price format
    expect(price).toMatch(/^\$\d+\.\d{2}$/);
    Logger.info(`Product price: ${price}`);
  });
});

/**
 * Inventory Page - Using Authenticated Fixture
 * Demonstrates: Using pre-authenticated fixture
 */
test.describe('Inventory Page - Quick Tests', () => {
  
  test('should work with authenticated fixture', async ({ authenticatedPage, inventoryPage }) => {
    // Page is already authenticated
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    
    // Perform quick test
    await inventoryPage.addProductToCart(TestData.products.backpack);
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(1);
  });
});