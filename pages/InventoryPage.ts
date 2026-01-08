import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Products/Inventory Page Object
 * Demonstrates:
 * - Complex locators
 * - List handling
 * - Dynamic element interaction
 */
export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly shoppingCartBadge: Locator;
  readonly shoppingCartLink: Locator;
  readonly menuButton: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly addToCartButtons: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    super(page);
    
    this.pageTitle = page.locator('.title');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.inventoryItems = page.locator('.inventory_item');
    this.addToCartButtons = page.locator('button[class*="btn_inventory"]');
    this.removeButtons = page.locator('button[class*="btn_secondary"]');
  }

  /**
   * Get page title text
   */
  async getPageTitle(): Promise<string> {
    return await this.pageTitle.textContent() || '';
  }

  /**
   * Get cart badge count
   */
  async getCartCount(): Promise<number> {
    const isVisible = await this.isElementVisible(this.shoppingCartBadge);
    if (!isVisible) return 0;
    
    const text = await this.shoppingCartBadge.textContent();
    return parseInt(text || '0');
  }

  /**
   * Add product to cart by name
   */
  async addProductToCart(productName: string): Promise<void> {
    const product = this.page.locator('.inventory_item', { hasText: productName });
    const addButton = product.locator('button[class*="btn_inventory"]');
    await addButton.click();
  }

  /**
   * Remove product from cart by name
   */
  async removeProductFromCart(productName: string): Promise<void> {
    const product = this.page.locator('.inventory_item', { hasText: productName });
    const removeButton = product.locator('button[class*="btn_secondary"]');
    await removeButton.click();
  }

  /**
   * Get all product names
   */
  async getAllProductNames(): Promise<string[]> {
    const names = await this.page.locator('.inventory_item_name').allTextContents();
    return names;
  }

  /**
   * Get all product prices
   */
  async getAllProductPrices(): Promise<string[]> {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices;
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  /**
   * Sort products
   */
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  /**
   * Open shopping cart
   */
  async openCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  /**
   * Open menu
   */
  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  /**
   * Check if product is in cart by name
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const product = this.page.locator('.inventory_item', { hasText: productName });
    const removeButton = product.locator('button[class*="btn_secondary"]');
    return await this.isElementVisible(removeButton);
  }

  /**
   * Get product price by name
   */
  async getProductPrice(productName: string): Promise<string> {
    const product = this.page.locator('.inventory_item', { hasText: productName });
    const price = product.locator('.inventory_item_price');
    return await price.textContent() || '';
  }
}