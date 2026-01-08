# Comprehensive Playwright Concepts Guide

## Table of Contents
1. [Core Concepts](#core-concepts)
2. [Architecture & Design Patterns](#architecture--design-patterns)
3. [Test Organization](#test-organization)
4. [Locator Strategies](#locator-strategies)
5. [Assertions](#assertions)
6. [Synchronization & Waits](#synchronization--waits)
7. [Advanced Features](#advanced-features)
8. [Best Practices](#best-practices)

---

## Core Concepts

### 1. Page Object Model (POM)

**What is it?**
A design pattern that creates an object repository for web elements. Each page is represented as a class with its elements and actions.

**Why use it?**
- Improves code maintainability
- Reduces code duplication
- Enhances readability
- Simplifies test updates when UI changes

**Implementation in this project:**

```typescript
// BasePage.ts - Base class with common functionality
export class BasePage {
  readonly page: Page;
  
  constructor(page: Page) {
    this.page = page;
  }
  
  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }
}

// LoginPage.ts - Specific page extending BasePage
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  
  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
  }
  
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }
}
```

**Files demonstrating this:**
- `pages/BasePage.ts`
- `pages/LoginPage.ts`
- `pages/InventoryPage.ts`
- `pages/CartPage.ts`
- `pages/CheckoutPage.ts`

### 2. Custom Fixtures

**What are they?**
Custom test setup and teardown logic that extends Playwright's built-in test functionality.

**Why use them?**
- Reusable test setup
- Automatic page object injection
- Consistent authentication state
- Cleaner test code

**Implementation:**

```typescript
type CustomFixtures = {
  loginPage: LoginPage;
  authenticatedPage: Page;  // Pre-logged-in state
};

export const test = base.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  
  authenticatedPage: async ({ page }, use) => {
    // Automatic login before test
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await use(page);
  }
});
```

**Benefits demonstrated:**
- No need to login in every test
- Automatic page object creation
- Clean test syntax

**Files:** `fixtures/customFixtures.ts`

### 3. Test Hooks

**What are they?**
Functions that run before/after tests for setup and teardown.

**Types:**
- `beforeEach`: Runs before each test
- `afterEach`: Runs after each test
- `beforeAll`: Runs once before all tests in the describe block
- `afterAll`: Runs once after all tests in the describe block

**Implementation:**

```typescript
test.describe('Login Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });
  
  test.afterEach(async () => {
    Logger.info('Test completed');
  });
  
  test('should login', async ({ loginPage }) => {
    // Test code
  });
});
```

**Use cases:**
- Navigate to pages
- Clean up test data
- Reset application state
- Log test execution

**Files:** All test files in `tests/` directory

---

## Architecture & Design Patterns

### 1. AAA Pattern (Arrange, Act, Assert)

**What is it?**
A test structure pattern:
- **Arrange**: Set up test data and preconditions
- **Act**: Perform the action being tested
- **Assert**: Verify the expected outcome

**Example:**

```typescript
test('should login successfully', async ({ loginPage, page }) => {
  // Arrange
  const { username, password } = TestData.validUsers.standard;
  
  // Act
  await loginPage.login(username, password);
  
  // Assert
  await expect(page).toHaveURL(/.*inventory.html/);
});
```

**Benefits:**
- Clear test structure
- Easy to understand
- Improved maintainability

### 2. Data-Driven Testing

**What is it?**
Running the same test with multiple sets of data.

**Implementation:**

```typescript
const testData = [
  { username: 'user1', password: 'pass1', expected: 'error1' },
  { username: 'user2', password: 'pass2', expected: 'error2' }
];

for (const data of testData) {
  test(`should validate ${data.username}`, async ({ page }) => {
    // Test using data
  });
}
```

**Benefits:**
- Increased test coverage
- Reduced code duplication
- Easy to add new test cases

**Files:** `tests/06-data-driven.spec.ts`

### 3. Centralized Test Data

**What is it?**
Storing all test data in one location.

**Implementation:**

```typescript
export const TestData = {
  validUsers: {
    standard: { username: 'standard_user', password: 'secret_sauce' }
  },
  products: {
    backpack: 'Sauce Labs Backpack'
  }
};
```

**Benefits:**
- Single source of truth
- Easy to update
- Consistent data across tests

**Files:** `fixtures/testData.ts`

---

## Test Organization

### 1. Test Suites

```typescript
test.describe('Login Functionality', () => {
  // Related tests grouped together
  test('positive test', async () => {});
  test('negative test', async () => {});
});
```

### 2. Test Isolation

Each test should:
- Be independent
- Not rely on other tests
- Clean up after itself

### 3. Parallel Execution

```typescript
test.describe.configure({ mode: 'parallel' });
```

**Benefits:**
- Faster test execution
- Better resource utilization

### 4. Test Naming

Use descriptive names:
```typescript
test('should display error for locked out user', async () => {});
```

---

## Locator Strategies

### 1. By ID (Most Reliable)

```typescript
page.locator('#user-name')
```

**When to use:** ID is unique and stable

### 2. By Data Attribute (Recommended)

```typescript
page.locator('[data-test="password"]')
```

**When to use:** Data attributes are specifically for testing

### 3. By CSS Selector

```typescript
page.locator('.login_logo')
page.locator('button.btn_primary')
```

**When to use:** For styling-based elements

### 4. By Text Content

```typescript
page.locator('text=Login')
page.getByText('Login')
```

**When to use:** Unique text on the page

### 5. By Role (Accessibility)

```typescript
page.getByRole('button', { name: 'Login' })
page.getByRole('textbox', { name: 'Username' })
```

**When to use:** Following accessibility best practices

### 6. By Placeholder

```typescript
page.getByPlaceholder('Username')
```

### 7. Combined Locators

```typescript
page.locator('.inventory_item', { hasText: 'Backpack' })
```

**When to use:** Need to narrow down to specific element

### 8. Parent-Child Relationships

```typescript
const product = page.locator('.inventory_item').first();
const button = product.locator('button');
```

---

## Assertions

### 1. Element Visibility

```typescript
await expect(locator).toBeVisible()
await expect(locator).toBeHidden()
```

### 2. Element State

```typescript
await expect(locator).toBeEnabled()
await expect(locator).toBeDisabled()
await expect(locator).toBeFocused()
await expect(locator).toBeChecked()
```

### 3. Element Content

```typescript
await expect(locator).toHaveText('Expected text')
await expect(locator).toContainText('Partial text')
await expect(locator).toHaveValue('input value')
```

### 4. Element Attributes

```typescript
await expect(locator).toHaveAttribute('href', '/login')
await expect(locator).toHaveClass('active')
```

### 5. URL Assertions

```typescript
await expect(page).toHaveURL('https://example.com')
await expect(page).toHaveURL(/.*inventory.html/)
```

### 6. Count Assertions

```typescript
await expect(locator).toHaveCount(5)
const count = await locator.count()
expect(count).toBe(5)
```

### 7. Numeric Comparisons

```typescript
expect(value).toBeGreaterThan(10)
expect(value).toBeLessThan(100)
expect(value).toBeCloseTo(9.99, 1) // For decimals
```

---

## Synchronization & Waits

### 1. Auto-Waiting (Built-in)

Playwright automatically waits for elements to be:
- Attached to DOM
- Visible
- Stable (not animating)
- Enabled
- Not covered by other elements

### 2. Wait for Selector

```typescript
await page.waitForSelector('#element', { state: 'visible' })
```

**States:** `visible`, `hidden`, `attached`, `detached`

### 3. Wait for URL

```typescript
await page.waitForURL('**/inventory.html')
await page.waitForURL(/.*checkout/)
```

### 4. Wait for Load State

```typescript
await page.waitForLoadState('load') // Default
await page.waitForLoadState('domcontentloaded')
await page.waitForLoadState('networkidle')
```

### 5. Wait for Function

```typescript
await page.waitForFunction(() => document.readyState === 'complete')
await page.waitForFunction(() => window.dataLoaded === true)
```

### 6. Wait for Timeout (Use Sparingly)

```typescript
await page.waitForTimeout(1000) // 1 second
```

**Note:** Avoid unless absolutely necessary

### 7. Custom Wait Conditions

```typescript
async waitForCartCount(expectedCount: number): Promise<void> {
  await this.page.waitForFunction(
    (count) => {
      const badge = document.querySelector('.shopping_cart_badge');
      return badge?.textContent === count.toString();
    },
    expectedCount
  );
}
```

---

## Advanced Features

### 1. Network Interception

**Intercept Requests:**

```typescript
page.on('request', request => {
  console.log('Request:', request.url());
});
```

**Modify Responses:**

```typescript
await page.route('**/api/data', route => {
  route.fulfill({
    status: 200,
    body: JSON.stringify({ data: 'mocked' })
  });
});
```

**Block Resources:**

```typescript
await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
```

**Files:** `tests/05-advanced-concepts.spec.ts`

### 2. API Testing

```typescript
const response = await request.get('https://api.example.com/data');
expect(response.ok()).toBeTruthy();
expect(response.status()).toBe(200);
const data = await response.json();
```

**Benefits:**
- Faster than UI testing
- Direct backend validation
- Can be used for test data setup

### 3. Multiple Browser Contexts

```typescript
const context1 = await browser.newContext();
const context2 = await browser.newContext();

const page1 = await context1.newPage();
const page2 = await context2.newPage();
```

**Use cases:**
- Test multi-user scenarios
- Isolated sessions
- Different user permissions

### 4. Mobile Testing

```typescript
const iPhone = devices['iPhone 12'];
const context = await browser.newContext({
  ...iPhone
});
```

**Configured in:** `playwright.config.ts`

### 5. Screenshots and Videos

**Automatic on failure:**
```typescript
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure'
}
```

**Manual:**
```typescript
await page.screenshot({ path: 'screenshot.png', fullPage: true });
```

### 6. Trace Viewer

```typescript
use: {
  trace: 'on-first-retry'
}
```

**View trace:**
```bash
npx playwright show-trace trace.zip
```

### 7. Multiple Tabs/Windows

```typescript
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.locator('a[target="_blank"]').click()
]);
```

### 8. Keyboard and Mouse Actions

**Keyboard:**
```typescript
await page.keyboard.type('Hello');
await page.keyboard.press('Enter');
await page.keyboard.press('Control+A');
```

**Mouse:**
```typescript
await page.mouse.click(x, y);
await page.mouse.dblclick(x, y);
await page.mouse.move(x, y);
```

### 9. Drag and Drop

```typescript
await page.locator('#source').dragTo(page.locator('#target'));
```

### 10. File Upload

```typescript
await page.locator('input[type="file"]').setInputFiles('file.pdf');
```

### 11. Dialogs (Alerts, Confirms, Prompts)

```typescript
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept(); // or dialog.dismiss()
});
```

---

## Best Practices

### 1. Test Independence
- Each test should run independently
- Don't rely on execution order
- Clean up test data

### 2. Avoid Hard Waits
- Use Playwright's auto-waiting
- Avoid `waitForTimeout()` when possible

### 3. Use Descriptive Names
- Test names should describe what they test
- Variable names should be self-explanatory

### 4. Keep Tests Focused
- One test should test one thing
- Break complex tests into smaller ones

### 5. Use Page Objects
- Encapsulate page logic
- Keep tests clean and readable

### 6. Handle Errors Gracefully
- Use try-catch where appropriate
- Provide meaningful error messages

### 7. Maintain Test Data
- Keep test data separate
- Use realistic data

### 8. Regular Maintenance
- Update selectors when UI changes
- Remove obsolete tests
- Refactor duplicate code

### 9. Documentation
- Comment complex logic
- Keep README updated
- Document known issues

### 10. CI/CD Integration
- Run tests in CI pipeline
- Generate reports
- Fail builds on test failures

---

## Debugging Tips

### 1. Playwright Inspector
```bash
npx playwright test --debug
```

### 2. UI Mode
```bash
npx playwright test --ui
```

### 3. Headed Mode
```bash
npx playwright test --headed
```

### 4. Slow Motion
```typescript
const browser = await chromium.launch({ slowMo: 1000 });
```

### 5. Verbose Logging
```bash
DEBUG=pw:api npx playwright test
```

### 6. Pause Test
```typescript
await page.pause(); // Opens Playwright Inspector
```

---

## Performance Optimization

### 1. Parallel Execution
- Run tests in parallel
- Configure workers in `playwright.config.ts`

### 2. Reuse Authentication
- Use authenticated fixtures
- Save/reuse storage state

### 3. Skip Unnecessary Waits
- Let Playwright handle waiting
- Use `networkidle` sparingly

### 4. Block Unnecessary Resources
- Block images, fonts if not needed
- Reduces load time

### 5. Use API for Data Setup
- Faster than UI interactions
- Prepare test data via API

---

## Common Patterns

### 1. Login Once, Reuse State
```typescript
// Save authenticated state
await context.storageState({ path: 'auth.json' });

// Reuse in new context
const context = await browser.newContext({ storageState: 'auth.json' });
```

### 2. Retry Failed Tests
```typescript
retries: process.env.CI ? 2 : 0
```

### 3. Conditional Test Execution
```typescript
test.skip(condition, 'reason');
test.only('focus on this test', async () => {});
```

### 4. Test Timeouts
```typescript
test('slow test', async ({ page }) => {
  test.setTimeout(60000); // 60 seconds
});
```

---

## Configuration Best Practices

### 1. Environment Variables
```typescript
baseURL: process.env.BASE_URL || 'https://default.com'
```

### 2. Multiple Environments
```typescript
// dev.config.ts
// staging.config.ts
// prod.config.ts
```

### 3. Reporter Configuration
- HTML for local development
- JSON/JUnit for CI/CD

### 4. Retry Strategy
- Enable retries in CI
- Disable locally for faster feedback

---

## Testing Strategies

### 1. Smoke Tests
- Critical path tests
- Run frequently
- Fast execution

### 2. Regression Tests
- Full test suite
- Run before releases
- Comprehensive coverage

### 3. E2E Tests
- Complete user journeys
- Fewer but more valuable
- Cover happy paths

### 4. Integration Tests
- Test component interactions
- API + UI validation

---

## Maintenance

### 1. Regular Updates
- Update Playwright regularly
- Update TypeScript and dependencies

### 2. Selector Strategy
- Prefer stable selectors (ID, data-test)
- Avoid brittle selectors (class, xpath)

### 3. Test Review
- Review failed tests
- Remove flaky tests
- Optimize slow tests

### 4. Documentation
- Keep docs updated
- Document workarounds
- Share knowledge

---

## Summary

This framework demonstrates:
- ✅ Complete test automation architecture
- ✅ Industry-standard design patterns
- ✅ All major Playwright features
- ✅ Best practices and conventions
- ✅ Real-world scenarios
- ✅ Production-ready structure

**Key Takeaways:**
1. POM improves maintainability
2. Fixtures enable code reuse
3. Data-driven testing increases coverage
4. Playwright provides powerful features
5. Good structure scales with project growth