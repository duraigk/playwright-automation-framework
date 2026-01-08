# Getting Started with This Project

## Welcome! 👋

This guide will help you get the project up and running in just a few minutes.

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 14 or higher)
  - Check version: `node --version`
  - Download: https://nodejs.org/

- **npm** (comes with Node.js)
  - Check version: `npm --version`

- **Git** (for version control)
  - Check version: `git --version`
  - Download: https://git-scm.com/

---

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd /path/to/Playwright
```

### Step 2: Install Dependencies
```bash
npm install
```
This will install:
- Playwright
- TypeScript
- All required Node modules

**Expected time**: 1-2 minutes

### Step 3: Install Playwright Browsers
```bash
npm run install:browsers
```
This downloads Chromium, Firefox, and WebKit browsers.

**Expected time**: 2-3 minutes

---

## Verify Installation

Run a quick test to ensure everything is set up correctly:

```bash
npm run test:login
```

You should see output showing tests passing:
```
✓ 7 tests passed (5.1s)
```

---

## Your First Test Run

### Option 1: Run All Tests (Headless)
```bash
npm test
```
Tests run in background, fast execution.

### Option 2: Run with Visible Browser (Recommended for First Time)
```bash
npm run test:headed
```
Watch the browser perform actions - great for understanding what's happening!

### Option 3: Interactive UI Mode (Best for Exploration)
```bash
npm run test:ui
```
Opens a GUI where you can:
- Select tests to run
- Watch execution in real-time
- Time-travel debug
- Explore test code

---

## Understanding the Results

After running tests, you'll see:
- ✓ Green checkmarks for passed tests
- ✗ Red X for failed tests
- Test execution time
- Summary statistics

### View Detailed Report
```bash
npm run report
```
Opens HTML report in browser with:
- Test results
- Screenshots (on failures)
- Videos (on failures)
- Execution timeline

---

## Project Structure Overview

```
playwright/
│
├── pages/                  # Where UI elements are defined
│   ├── LoginPage.ts       # Login page elements & actions
│   ├── InventoryPage.ts   # Product page
│   └── ...
│
├── tests/                  # Your test files
│   ├── 01-login.spec.ts   # Login tests
│   ├── 02-inventory.spec.ts
│   └── ...
│
├── fixtures/               # Reusable test setup
│   ├── testData.ts        # Test data (usernames, products)
│   └── customFixtures.ts  # Custom test helpers
│
├── utils/                  # Helper functions
│   └── helpers.ts         # Logger, screenshot helpers
│
└── playwright.config.ts    # Configuration file
```

---

## Exploring the Code

### 1. Check Out a Page Object
Open `pages/LoginPage.ts`:
```typescript
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```
**Notice**: Clean, reusable methods for page actions.

### 2. Check Out a Test
Open `tests/01-login.spec.ts`:
```typescript
test('should successfully login', async ({ loginPage, page }) => {
  const { username, password } = TestData.validUsers.standard;
  await loginPage.login(username, password);
  await expect(page).toHaveURL(/.*inventory.html/);
});
```
**Notice**: Readable, focused test logic.

### 3. Check Out Test Data
Open `fixtures/testData.ts`:
```typescript
export const TestData = {
  validUsers: {
    standard: {
      username: 'standard_user',
      password: 'secret_sauce'
    }
  }
};
```
**Notice**: Centralized, easy to maintain.

---

## Running Specific Tests

### By Test File
```bash
npm run test:login      # Login tests only
npm run test:checkout   # Checkout tests only
```

### By Browser
```bash
npm run test:chromium   # Chrome only
npm run test:firefox    # Firefox only
npm run test:webkit     # Safari only
```

### By Test Name
```bash
npx playwright test -g "should successfully login"
```

---

## Debugging Tips

### Method 1: Debug Mode
```bash
npm run test:debug
```
Opens Playwright Inspector for step-by-step debugging.

### Method 2: Headed Mode with Slow Motion
Edit `playwright.config.ts` temporarily:
```typescript
use: {
  launchOptions: {
    slowMo: 1000  // 1 second delay between actions
  }
}
```

### Method 3: Console Logs
Already implemented! Check terminal output for `[INFO]` logs.

---

## Common Commands Cheat Sheet

| Command | What It Does |
|---------|-------------|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run with visible browser |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:debug` | Debug mode |
| `npm run report` | View test report |
| `npm run test:login` | Run only login tests |
| `npm run codegen` | Generate test code from actions |

---

## Next Steps

### 1. Explore Test Files
- Open `tests/01-login.spec.ts` - Basic tests
- Open `tests/04-checkout.spec.ts` - E2E flow
- Open `tests/05-advanced-concepts.spec.ts` - Advanced features

### 2. Read Documentation
- `README.md` - Project overview
- `CONCEPTS_GUIDE.md` - Detailed explanations
- `PROJECT_SHOWCASE.md` - Presentation guide
- `QUICK_REFERENCE.md` - Command reference

### 3. Try Modifications
- Add a new test in `tests/01-login.spec.ts`
- Change test data in `fixtures/testData.ts`
- Add a new assertion

### 4. Experiment with Different Browsers
```bash
npm run test:firefox
npm run test:webkit
npm run test:mobile
```

---

## Understanding Test Output

### Terminal Output
```
Running 7 tests using 4 workers    # Parallel execution
[INFO] Navigating to login page     # Custom logs
✓ should successfully login (1.6s) # Passed test
7 passed (5.1s)                    # Summary
```

### HTML Report
After running `npm run report`, you'll see:
- **Summary Dashboard**: Pass/fail statistics
- **Test Details**: Click any test for details
- **Screenshots**: Visual proof of failures
- **Traces**: Timeline of actions

---

## Troubleshooting

### Issue: "Command not found: npx"
**Solution**: Install Node.js from https://nodejs.org/

### Issue: "Cannot find module"
**Solution**: Run `npm install` again

### Issue: Tests timeout
**Solution**: 
1. Check internet connection
2. Verify https://www.saucedemo.com is accessible
3. Increase timeout in `playwright.config.ts`

### Issue: Browsers not installed
**Solution**: Run `npm run install:browsers`

### Issue: Port already in use
**Solution**: No server needed - this project tests an external website

---

## Tips for Success

1. **Start Small**: Run one test file first
2. **Use UI Mode**: Best for learning (`npm run test:ui`)
3. **Read Logs**: Terminal output shows what's happening
4. **Check Reports**: HTML report has detailed info
5. **Experiment**: Try modifying tests to learn
6. **Ask Questions**: Check documentation files

---

## What Makes This Project Special?

### ✨ Professional Architecture
- Page Object Model pattern
- TypeScript for type safety
- Modular, scalable structure

### ✨ Best Practices
- Reusable components
- Data-driven testing
- Comprehensive coverage

### ✨ Advanced Features
- Network interception
- API testing
- Multiple browser support
- Parallel execution

### ✨ Production-Ready
- CI/CD integration
- Multiple report formats
- Error handling
- Retry mechanisms

---

## Learning Path

### Week 1: Basics
- [x] Install and setup
- [ ] Run all tests
- [ ] Read test files
- [ ] Understand Page Objects

### Week 2: Intermediate
- [ ] Modify existing tests
- [ ] Add new test cases
- [ ] Understand fixtures
- [ ] Explore different browsers

### Week 3: Advanced
- [ ] Study advanced concepts
- [ ] Add network interception
- [ ] Try API testing
- [ ] Customize configuration

---

## Resources

### Documentation
- [Playwright Official Docs](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Test Application
- [SauceDemo](https://www.saucedemo.com) - The app we're testing

### Video Tutorials
- [Playwright YouTube Channel](https://www.youtube.com/@Playwrightdev)

---

## Getting Help

### Check Documentation First
1. `README.md` - Overview
2. `CONCEPTS_GUIDE.md` - Detailed concepts
3. `QUICK_REFERENCE.md` - Commands

### Debug Issues
1. Use `npm run test:debug`
2. Check terminal logs
3. View HTML report
4. Add console.logs in code

---

## Summary

You now have:
- ✅ Project installed and running
- ✅ Understanding of structure
- ✅ Knowledge of basic commands
- ✅ Resources for learning

**Next Action**: Run `npm run test:ui` and explore! 🚀

---

**Need Help?** Check the documentation files or review the code comments.

**Ready to Demo?** Read `PROJECT_SHOWCASE.md` for presentation guide.

**Want to Learn?** Read `CONCEPTS_GUIDE.md` for deep dive into concepts.

---

**Happy Testing! 🎭**