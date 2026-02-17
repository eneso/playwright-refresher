# Playwright Basics

A comprehensive showcase of Playwright's capabilities and features for web automation and testing.

## 🚀 What is Playwright?

Playwright is a modern end-to-end testing framework developed by Microsoft that enables reliable automation across all major browsers (Chromium, Firefox, WebKit) with a single API.

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## 🛠️ Setup

1. Clone this repository:
```bash
git clone <your-repo-url>
cd playwright-basics
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## 🎯 Features Covered

### 1. Basic Features
- ✅ Browser automation (Chromium, Firefox, WebKit)
- ✅ Navigation and page interactions
- ✅ Element selectors (CSS, XPath, Text, Role-based)
- ✅ Assertions and expectations
- ✅ Waiting strategies and auto-waiting

### 2. Interactions
- ✅ Clicking elements
- ✅ Typing and filling forms
- ✅ Dropdown selection
- ✅ Checkboxes and radio buttons
- ✅ File uploads
- ✅ Keyboard and mouse actions

### 3. Advanced Features
- ✅ Screenshots and videos
- ✅ Network interception and mocking
- ✅ Multiple browser contexts
- ✅ Mobile emulation
- ✅ Geolocation and permissions
- ✅ Page Object Model
- ✅ Custom fixtures
- ✅ API testing
- ✅ Visual comparisons

## 🏃 Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (see the browser):
```bash
npm run test:headed
```

Run tests in UI mode (interactive):
```bash
npm run test:ui
```

Run tests in debug mode:
```bash
npm run test:debug
```

Run specific test suites:
```bash
npm run test:basic        # Basic features
npm run test:interactions # User interactions
npm run test:advanced     # Advanced features
```

View test report:
```bash
npm run test:report
```

## 📁 Project Structure

```
playwright-basics/
├── tests/
│   ├── 01-basic/
│   │   ├── navigation.spec.ts      # Navigation basics
│   │   ├── selectors.spec.ts       # Different selector strategies
│   │   └── assertions.spec.ts      # Assertions and expectations
│   ├── 02-interactions/
│   │   ├── clicks.spec.ts          # Click interactions
│   │   ├── forms.spec.ts           # Form handling
│   │   └── keyboard-mouse.spec.ts  # Keyboard and mouse actions
│   ├── 03-advanced/
│   │   ├── screenshots.spec.ts     # Screenshot capabilities
│   │   ├── network.spec.ts         # Network interception
│   │   ├── mobile.spec.ts          # Mobile emulation
│   │   └── api-testing.spec.ts     # API testing
│   └── page-objects/
│       └── ExamplePage.ts          # Page Object Model example
├── playwright.config.ts            # Playwright configuration
├── package.json
└── README.md
```

## 🧪 Test Examples

### Basic Navigation
```typescript
test('navigate to page', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

### Element Interaction
```typescript
test('fill form', async ({ page }) => {
  await page.fill('#username', 'testuser');
  await page.click('button[type="submit"]');
});
```

### Network Interception
```typescript
test('mock API response', async ({ page }) => {
  await page.route('**/api/data', route => {
    route.fulfill({ json: { mocked: true } });
  });
});
```

## 🔧 Configuration

The `playwright.config.ts` file includes:
- Multiple browser configurations
- Parallel execution settings
- Screenshot and video recording
- Base URL configuration
- Reporter settings

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

## 🤝 Contributing

Feel free to explore, modify, and extend these examples to learn more about Playwright!

## 📄 License

MIT
