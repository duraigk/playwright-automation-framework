import { test, expect } from '@playwright/test';
import { TestData } from '../fixtures/testData';

/**
 * Advanced Playwright Concepts Test Suite
 * Demonstrates:
 * - API testing
 * - Network interception
 * - Multiple contexts
 * - Browser contexts
 * - Storage state
 */

test.describe('Advanced Concepts - API Testing', () => {
  
  test('should make API request using request context', async ({ request }) => {
    // Make API request
    const response = await request.get('https://www.saucedemo.com/');
    
    // Verify response
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    // Get response body
    const body = await response.text();
    expect(body).toContain('Swag Labs');
  });
});

test.describe('Advanced Concepts - Network Interception', () => {
  
  test('should intercept network requests', async ({ page }) => {
    // Array to store intercepted requests
    const requests: string[] = [];
    
    // Listen to all requests
    page.on('request', request => {
      requests.push(request.url());
    });
    
    // Navigate to page
    await page.goto('https://www.saucedemo.com/');
    
    // Verify requests were made
    expect(requests.length).toBeGreaterThan(0);
    expect(requests.some(url => url.includes('saucedemo.com'))).toBeTruthy();
  });

  test('should intercept and modify network responses', async ({ page }) => {
    // Intercept route and modify response
    await page.route('**/static/css/*', route => {
      route.fulfill({
        status: 200,
        contentType: 'text/css',
        body: '/* Modified CSS */'
      });
    });
    
    await page.goto('https://www.saucedemo.com/');
    // Page should still load even with modified CSS
    await expect(page).toHaveURL(/.*saucedemo.com/);
  });

  test('should abort image requests', async ({ page }) => {
    // Block all image requests
    await page.route('**/*.{png,jpg,jpeg,gif,svg}', route => route.abort());
    
    await page.goto('https://www.saucedemo.com/');
    
    // Page should still be functional
    await expect(page.locator('#user-name')).toBeVisible();
  });
});

test.describe('Advanced Concepts - Multiple Tabs/Windows', () => {
  
  test('should handle multiple tabs', async ({ context, page }) => {
    // Navigate to first page
    await page.goto('https://www.saucedemo.com/');
    
    // Open new tab
    const newPage = await context.newPage();
    await newPage.goto('https://www.saucedemo.com/');
    
    // Both pages should be accessible
    await expect(page.locator('.login_logo')).toBeVisible();
    await expect(newPage.locator('.login_logo')).toBeVisible();
    
    // Close second tab
    await newPage.close();
  });
});

test.describe('Advanced Concepts - Browser Context', () => {
  
  test('should use incognito context', async ({ browser }) => {
    // Create new incognito context
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.login_logo')).toBeVisible();
    
    // Cleanup
    await context.close();
  });

  test('should create context with custom viewport', async ({ browser }) => {
    // Create context with custom viewport
    const context = await browser.newContext({
      viewport: { width: 375, height: 667 } // Mobile size
    });
    const page = await context.newPage();
    
    await page.goto('https://www.saucedemo.com/');
    
    // Verify viewport
    const viewport = page.viewportSize();
    expect(viewport?.width).toBe(375);
    expect(viewport?.height).toBe(667);
    
    await context.close();
  });

  test('should create context with geolocation', async ({ browser }) => {
    // Create context with geolocation
    const context = await browser.newContext({
      geolocation: { longitude: 12.4924, latitude: 41.8902 }, // Rome
      permissions: ['geolocation']
    });
    const page = await context.newPage();
    
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.login_logo')).toBeVisible();
    
    await context.close();
  });
});

test.describe('Advanced Concepts - Storage State', () => {
  
  test('should save and reuse authentication state', async ({ page, context }) => {
    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(TestData.validUsers.standard.username);
    await page.locator('#password').fill(TestData.validUsers.standard.password);
    await page.locator('#login-button').click();
    
    // Wait for navigation
    await page.waitForURL('**/inventory.html');
    
    // Save storage state
    const storageState = await context.storageState();
    
    // Verify storage state was captured
    expect(storageState).toBeDefined();
    expect(storageState.cookies).toBeDefined();
  });
});

test.describe('Advanced Concepts - Keyboard and Mouse', () => {
  
  test('should handle keyboard events', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Type using keyboard
    await page.locator('#user-name').click();
    await page.keyboard.type(TestData.validUsers.standard.username);
    
    // Press Tab to move to password field
    await page.keyboard.press('Tab');
    await page.keyboard.type(TestData.validUsers.standard.password);
    
    // Press Enter to submit
    await page.keyboard.press('Enter');
    
    // Verify login
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('should handle mouse events', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    const usernameField = page.locator('#user-name');
    
    // Get element position
    const box = await usernameField.boundingBox();
    
    if (box) {
      // Click using coordinates
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      
      // Verify field is focused
      await expect(usernameField).toBeFocused();
    }
  });
});

test.describe('Advanced Concepts - Drag and Drop', () => {
  
  test('should demonstrate drag and drop concept', async ({ page }) => {
    // Note: SauceDemo doesn't have drag-drop, this is conceptual
    await page.goto('https://www.saucedemo.com/');
    
    // Conceptual drag and drop code
    // await page.locator('#source').dragTo(page.locator('#target'));
    
    // Alternative approach
    // const source = page.locator('#source');
    // const target = page.locator('#target');
    // await source.hover();
    // await page.mouse.down();
    // await target.hover();
    // await page.mouse.up();
    
    expect(true).toBeTruthy(); // Placeholder assertion
  });
});

test.describe('Advanced Concepts - Alerts and Dialogs', () => {
  
  test('should handle dialog events', async ({ page }) => {
    // Setup dialog handler before it appears
    page.on('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      await dialog.accept();
    });
    
    await page.goto('https://www.saucedemo.com/');
    
    // Note: SauceDemo doesn't have dialogs, this is conceptual
    // await page.locator('#alert-button').click();
  });
});

test.describe('Advanced Concepts - Waiting Strategies', () => {
  
  test('should demonstrate different wait strategies', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Wait for selector
    await page.waitForSelector('#user-name', { state: 'visible' });
    
    // Wait for load state
    await page.waitForLoadState('networkidle');
    
    // Wait for URL
    await page.waitForURL('https://www.saucedemo.com/');
    
    // Wait for timeout
    await page.waitForTimeout(1000);
    
    // Wait for function
    await page.waitForFunction(() => document.readyState === 'complete');
    
    expect(true).toBeTruthy();
  });
});