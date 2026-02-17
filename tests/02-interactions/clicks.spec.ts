import { test, expect } from '@playwright/test';

/**
 * Click Interactions
 * Demonstrates different ways to click elements
 */

test.describe('Click Interactions', () => {
  test('basic click', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Simple click
    await page.getByRole('link', { name: 'Get started' }).first().click();
    
    // Verify navigation
    await expect(page).toHaveURL(/.*intro/);
  });

  test('double click', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add a todo
    await page.getByPlaceholder('What needs to be done?').fill('Test task');
    await page.keyboard.press('Enter');
    
    // Double-click to edit
    const todo = page.locator('.todo-list li label').first();
    await todo.dblclick();
    
    // Verify edit mode
    await expect(page.locator('.editing')).toBeVisible();
  });

  test('right click (context menu)', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Right-click to open context menu
    await page.locator('h1').click({ button: 'right' });
  });

  test('click with modifiers', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Click with Ctrl/Cmd (opens in new tab)
    await page.getByRole('link', { name: 'API' }).first().click({ 
      modifiers: ['Control'] 
    });
    
    // Note: In headless mode, new tab behavior might differ
  });

  test('click at specific position', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Click at x, y coordinates relative to element
    await page.locator('h1').click({ position: { x: 10, y: 10 } });
  });

  test('force click (bypass actionability checks)', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Force click even if element is not actionable
    await page.locator('h1').click({ force: true });
  });

  test('click and wait for navigation', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Wait for navigation after click
    await Promise.all([
      page.waitForNavigation(),
      page.getByRole('link', { name: 'Get started' }).first().click()
    ]);
  });

  test('click multiple elements', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add multiple todos
    const tasks = ['Task 1', 'Task 2', 'Task 3'];
    for (const task of tasks) {
      await page.getByPlaceholder('What needs to be done?').fill(task);
      await page.keyboard.press('Enter');
    }
    
    // Click all checkboxes
    const checkboxes = page.locator('.toggle');
    const count = await checkboxes.count();
    
    for (let i = 0; i < count; i++) {
      await checkboxes.nth(i).click();
    }
    
    // Verify all are checked
    await expect(checkboxes.first()).toBeChecked();
  });

  test('hover and click', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Hover over element first
    const link = page.getByRole('link', { name: 'Docs' }).first();
    await link.hover();
    
    // Then click
    await link.click();
  });

  test('click with delay', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Click with delay (useful for debugging)
    await page.locator('h1').click({ delay: 100 });
  });

  test('click and drag', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Click and drag from one element to another
    const source = page.locator('h1');
    const target = page.locator('p').first();
    
    await source.dragTo(target);
  });

  test('click with retry', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Playwright automatically retries clicks if element is not ready
    // This click will wait for the element to be actionable
    await page.getByRole('link', { name: 'Get started' }).first().click({ timeout: 10000 });
  });
});
