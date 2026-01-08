# Quick Reference Guide

## Essential Commands

### Installation
```bash
npm install                  # Install dependencies
npm run install:browsers     # Install Playwright browsers
```

### Running Tests
```bash
npm test                     # Run all tests
npm run test:headed          # Run with visible browser
npm run test:ui              # Run in UI mode (recommended for demo)
npm run test:debug           # Debug mode
```

### Run Specific Test Suites
```bash
npm run test:login           # Login tests
npm run test:inventory       # Inventory/product tests
npm run test:cart            # Shopping cart tests
npm run test:checkout        # Checkout flow tests
npm run test:advanced        # Advanced concepts
npm run test:data-driven     # Data-driven tests
```

### Run Specific Browsers
```bash
npm run test:chromium        # Chrome browser
npm run test:firefox         # Firefox browser
npm run test:webkit          # Safari browser
npm run test:mobile          # Mobile viewports
```

### Reports
```bash
npm run report               # Open HTML report
```

### Debugging Tools
```bash
npm run codegen              # Record actions and generate code
npx playwright test --debug  # Step-by-step debugging
PWDEBUG=1 npm test          # Playwright inspector
```

---

## Test Credentials

**Application URL**: https://www.saucedemo.com

### Valid Users
- **Username**: `standard_user` | **Password**: `secret_sauce`
- **Username**: `problem_user` | **Password**: `secret_sauce`
- **Username**: `performance_glitch_user` | **Password**: `secret_sauce`

### Invalid Users (for testing)
- **Username**: `locked_out_user` | **Password**: `secret_sauce` (locked out)
- **Username**: `invalid_user` | **Password**: `wrong_pass` (invalid credentials)

---

## Project Structure Quick Reference

```
playwright/
├── pages/              # Page Objects (POM)
├── tests/              # Test Specifications
├── fixtures/           # Custom Fixtures & Test Data
├── utils/              # Helper Functions
├── playwright.config.ts # Configuration
└── package.json        # Dependencies & Scripts
```

---

## Common Patterns

### Using Page Objects
```typescript
test('example', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('username', 'password');
});
```

### Using Test Data
```typescript
import { TestData } from '../fixtures/testData';

const user = TestData.validUsers.standard;
await loginPage.login(user.username, user.password);
```

### Using Authenticated Fixture
```typescript
test('quick test', async ({ authenticatedPage, inventoryPage }) => {
  // Already logged in, start from inventory page
  await inventoryPage.addProductToCart('Backpack');
});
```

---

## Assertions Quick Reference

```typescript
// Visibility
await expect(locator).toBeVisible()
await expect(locator).toBeHidden()

// Text
await expect(locator).toHaveText('Expected')
await expect(locator).toContainText('Partial')

// URL
await expect(page).toHaveURL('https://example.com')
await expect(page).toHaveURL(/.*inventory/)

// Value
await expect(input).toHaveValue('value')

// Count
await expect(locator).toHaveCount(5)

// Attribute
await expect(locator).toHaveAttribute('href', '/path')
```

---

## Locator Strategies Quick Reference

```typescript
// By ID (Best)
page.locator('#id')

// By Data Attribute (Recommended)
page.locator('[data-test="name"]')

// By Class
page.locator('.class-name')

// By Text
page.getByText('Login')

// By Role (Accessibility)
page.getByRole('button', { name: 'Submit' })

// Combined
page.locator('.item', { hasText: 'Product' })

// Chained
page.locator('.parent').locator('.child')
```

---

## Waiting Strategies

```typescript
// Auto-wait (built-in, preferred)
await page.locator('#element').click()

// Wait for selector
await page.waitForSelector('#element')

// Wait for URL
await page.waitForURL('**/inventory.html')

// Wait for load state
await page.waitForLoadState('networkidle')

// Wait for function
await page.waitForFunction(() => window.loaded === true)
```

---

## Demo Checklist

### Before Demo
- [ ] Run `npm install`
- [ ] Run `npm run install:browsers`
- [ ] Run `npm test` to ensure everything works
- [ ] Review test results

### During Demo
1. [ ] Show project structure
2. [ ] Explain POM pattern with LoginPage example
3. [ ] Run `npm run test:login -- --headed` to show visible execution
4. [ ] Run `npm run test:ui` to show interactive mode
5. [ ] Open HTML report with `npm run report`
6. [ ] Show configuration in `playwright.config.ts`
7. [ ] Explain custom fixtures
8. [ ] Demonstrate data-driven testing

### Key Points to Highlight
- Type safety with TypeScript
- Reusable page objects
- Custom fixtures for efficiency
- Cross-browser testing
- Parallel execution
- Comprehensive reporting
- Advanced features (network interception, API testing)

---

## Troubleshooting

### Issue: Tests fail on first run
**Solution**: Ensure browsers are installed
```bash
npm run install:browsers
```

### Issue: Port already in use
**Solution**: No server needed for this project (tests external site)

### Issue: Timeout errors
**Solution**: Check internet connection, increase timeout in config

### Issue: Can't find screenshots
**Solution**: Screenshots only generated on failures, check `test-results/` folder

---

## Tips for Best Demo Experience

1. **Use UI Mode**: Most impressive for live demo
   ```bash
   npm run test:ui
   ```

2. **Show Headed Mode**: Viewers can see browser actions
   ```bash
   npm run test:headed
   ```

3. **Open Report First**: Have report ready to show
   ```bash
   npm run report
   ```

4. **Pick Key Tests**: Focus on `01-login.spec.ts` and `04-checkout.spec.ts`

5. **Explain Architecture**: Show `pages/` and `tests/` structure

6. **Highlight Type Safety**: Show autocomplete in IDE

7. **Demo Debugging**: Use `--debug` flag for one test

---

## Key Files to Review

### Configuration
- `playwright.config.ts` - Main configuration
- `tsconfig.json` - TypeScript settings
- `package.json` - Dependencies and scripts

### Core Implementation
- `pages/BasePage.ts` - Base page object
- `pages/LoginPage.ts` - Page object example
- `fixtures/customFixtures.ts` - Custom fixtures
- `fixtures/testData.ts` - Test data

### Test Examples
- `tests/01-login.spec.ts` - Basic tests
- `tests/04-checkout.spec.ts` - E2E flow
- `tests/05-advanced-concepts.spec.ts` - Advanced features
- `tests/06-data-driven.spec.ts` - Data-driven approach

### Documentation
- `README.md` - Project overview
- `CONCEPTS_GUIDE.md` - Detailed concepts
- `PROJECT_SHOWCASE.md` - Presentation guide

---

## Performance Metrics

- **Single test**: 3-5 seconds
- **Login suite**: 20-30 seconds
- **Full suite (parallel)**: 2-3 minutes
- **Full suite (sequential)**: 5-7 minutes

---

## Quick Links

- [Playwright Docs](https://playwright.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [Test Application](https://www.saucedemo.com)

---

**Last Updated**: December 2024