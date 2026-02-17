import { test, expect } from '@playwright/test';

/**
 * Selector Examples
 * Demonstrates different ways to locate elements on a page
 */

test.describe('Element Selectors', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to a page with various elements
    await page.goto('https://www.example.com');
  });

  test('select by CSS selector', async ({ page }) => {
    // Select by tag name
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    
    // Select by class
    const content = page.locator('.example-content');
    
    // Select by ID
    const main = page.locator('#main');
  });

  test('select by text content', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Select element containing specific text
    const element = page.getByText('Playwright enables reliable');
    await expect(element).toBeVisible();
    
    // Select by exact text match
    const exactMatch = page.getByText('Get started', { exact: true });
  });

  test('select by role (recommended)', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Select by ARIA role
    const link = page.getByRole('link', { name: 'Get started' });
    await expect(link.first()).toBeVisible();
    
    // Select button by role
    const button = page.getByRole('button', { name: 'Search' });
    
    // Select heading by role
    const heading = page.getByRole('heading', { level: 1 });
  });

  test('select by test id', async ({ page }) => {
    // Best practice: use data-testid attributes
    // Example: <button data-testid="submit-button">Submit</button>
    const element = page.getByTestId('submit-button');
    
    // Custom test id attribute
    const customElement = page.locator('[data-test="custom-element"]');
  });

  test('select by placeholder', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Select input by placeholder text
    const input = page.getByPlaceholder('What needs to be done?');
    await expect(input).toBeVisible();
  });

  test('select by label', async ({ page }) => {
    // Select input by its label
    // Example: <label for="email">Email</label><input id="email" />
    const input = page.getByLabel('Email');
  });

  test('select by title attribute', async ({ page }) => {
    // Select by title attribute
    const element = page.getByTitle('Close');
  });

  test('select by XPath', async ({ page }) => {
    // XPath selector
    const element = page.locator('xpath=//button[@type="submit"]');
    
    // Alternative XPath syntax
    const altElement = page.locator('//div[@class="container"]');
  });

  test('chain selectors', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Chain multiple selectors
    const nav = page.locator('nav');
    const link = nav.getByRole('link', { name: 'API' });
  });

  test('filter selectors', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Filter by text
    const links = page.getByRole('link');
    const specificLink = links.filter({ hasText: 'Docs' });
    
    // Filter by another locator
    const sections = page.locator('section');
    const sectionWithButton = sections.filter({ has: page.getByRole('button') });
  });

  test('nth element', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Get first element
    const firstLink = page.getByRole('link').first();
    
    // Get last element
    const lastLink = page.getByRole('link').last();
    
    // Get nth element (0-indexed)
    const thirdLink = page.getByRole('link').nth(2);
  });

  test('count elements', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Count matching elements
    const linkCount = await page.getByRole('link').count();
    expect(linkCount).toBeGreaterThan(0);
  });

  test('select parent and siblings', async ({ page }) => {
    // Select parent
    const child = page.locator('.child-element');
    const parent = child.locator('..');
    
    // Select following sibling
    const sibling = page.locator('.element ~ .sibling');
  });

  test('has text vs includes text', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Has text (partial match)
    const element1 = page.locator('text=Playwright');
    
    // Includes specific text
    const element2 = page.getByText(/enables reliable/i);
  });
});
