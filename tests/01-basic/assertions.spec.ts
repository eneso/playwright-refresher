import { test, expect } from '@playwright/test';

/**
 * Assertions and Expectations
 * Demonstrates various assertion methods in Playwright
 */

test.describe('Assertions', () => {
  test('page assertions', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Assert page title
    await expect(page).toHaveTitle(/Playwright/);
    await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
    
    // Assert page URL
    await expect(page).toHaveURL('https://playwright.dev/');
    await expect(page).toHaveURL(/playwright/);
  });

  test('element visibility assertions', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const heading = page.getByRole('heading', { name: /Playwright/i }).first();
    
    // Assert element is visible
    await expect(heading).toBeVisible();
    
    // Assert element is hidden
    const hiddenElement = page.locator('.non-existent-element');
    await expect(hiddenElement).toBeHidden();
    
    // Assert element is attached to DOM
    await expect(heading).toBeAttached();
  });

  test('element state assertions', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Assert element is enabled
    await expect(input).toBeEnabled();
    
    // Assert element is editable
    await expect(input).toBeEditable();
    
    // Assert element is focused (after focus action)
    await input.focus();
    await expect(input).toBeFocused();
  });

  test('text content assertions', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const heading = page.locator('h1');
    
    // Assert element has text
    await expect(heading).toHaveText('Example Domain');
    
    // Assert element contains text (partial match)
    await expect(heading).toContainText('Example');
    
    // Assert with regex
    await expect(heading).toHaveText(/Example/i);
  });

  test('attribute assertions', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const link = page.getByRole('link', { name: 'Get started' }).first();
    
    // Assert element has attribute
    await expect(link).toHaveAttribute('href', /intro/);
    
    // Assert element has class
    await expect(link).toHaveClass(/navbar/);
  });

  test('value assertions for inputs', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Type a value
    await input.fill('Buy groceries');
    
    // Assert input has value
    await expect(input).toHaveValue('Buy groceries');
    
    // Clear and assert empty
    await input.clear();
    await expect(input).toHaveValue('');
  });

  test('count assertions', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add some todos
    await page.getByPlaceholder('What needs to be done?').fill('Task 1');
    await page.keyboard.press('Enter');
    await page.getByPlaceholder('What needs to be done?').fill('Task 2');
    await page.keyboard.press('Enter');
    await page.getByPlaceholder('What needs to be done?').fill('Task 3');
    await page.keyboard.press('Enter');
    
    // Assert element count
    const todos = page.locator('.todo-list li');
    await expect(todos).toHaveCount(3);
  });

  test('screenshot comparison', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Visual comparison (creates baseline on first run)
    await expect(page).toHaveScreenshot('example-page.png');
  });

  test('checkbox and radio assertions', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add a todo
    await page.getByPlaceholder('What needs to be done?').fill('Test task');
    await page.keyboard.press('Enter');
    
    const checkbox = page.locator('.toggle').first();
    
    // Assert checkbox is not checked
    await expect(checkbox).not.toBeChecked();
    
    // Check the checkbox
    await checkbox.check();
    
    // Assert checkbox is checked
    await expect(checkbox).toBeChecked();
  });

  test('negative assertions', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const heading = page.getByRole('heading').first();
    
    // Use .not for negative assertions
    await expect(heading).not.toHaveText('Wrong Text');
    await expect(heading).not.toBeHidden();
    
    const nonExistent = page.locator('.does-not-exist');
    await expect(nonExistent).not.toBeVisible();
  });

  test('soft assertions', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Soft assertions don't stop test execution on failure
    await expect.soft(page).toHaveTitle('Example Domain');
    await expect.soft(page).toHaveURL('https://www.example.com/');
    
    // Test continues even if soft assertions fail
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('custom timeout for assertions', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const element = page.locator('h1');
    
    // Set custom timeout for assertion (default is 5000ms)
    await expect(element).toBeVisible({ timeout: 10000 });
  });

  test('CSS assertions', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const heading = page.getByRole('heading').first();
    
    // Assert CSS properties
    await expect(heading).toHaveCSS('font-weight', '700');
  });

  test('array and list assertions', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add multiple todos
    const tasks = ['Buy milk', 'Walk dog', 'Write code'];
    for (const task of tasks) {
      await page.getByPlaceholder('What needs to be done?').fill(task);
      await page.keyboard.press('Enter');
    }
    
    // Get all todo texts
    const todoTexts = page.locator('.todo-list li label');
    
    // Assert text content of multiple elements
    await expect(todoTexts).toHaveText(tasks);
  });

  test('wait for element state changes', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Wait for element to be visible
    await input.waitFor({ state: 'visible' });
    
    // Wait for element to be attached
    await input.waitFor({ state: 'attached' });
  });
});
