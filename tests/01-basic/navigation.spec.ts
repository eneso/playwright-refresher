import { test, expect } from '@playwright/test';

/**
 * Basic Navigation Examples
 * Demonstrates how to navigate between pages and handle URLs
 */

test.describe('Navigation Basics', () => {
  test('navigate to a URL and verify title', async ({ page }) => {
    // Navigate to a webpage
    await page.goto('https://playwright.dev');
    
    // Verify the page title
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('navigate to URL and verify URL', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Verify the current URL
    await expect(page).toHaveURL('https://playwright.dev/');
  });

  test('click a link and verify navigation', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Click on a link
    await page.getByRole('link', { name: 'Get started' }).first().click();
    
    // Verify navigation occurred
    await expect(page).toHaveURL(/.*intro/);
  });

  test('navigate back and forward', async ({ page }) => {
    // Navigate to first page
    await page.goto('https://playwright.dev');
    
    // Navigate to second page
    await page.getByRole('link', { name: 'Get started' }).first().click();
    
    // Go back
    await page.goBack();
    await expect(page).toHaveURL('https://playwright.dev/');
    
    // Go forward
    await page.goForward();
    await expect(page).toHaveURL(/.*intro/);
  });

  test('reload the page', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Reload the page
    await page.reload();
    
    // Verify page is still loaded
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('wait for navigation', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Wait for navigation to complete
    await Promise.all([
      page.waitForNavigation(),
      page.getByRole('link', { name: 'Get started' }).first().click()
    ]);
    
    await expect(page).toHaveURL(/.*intro/);
  });

  test('handle query parameters', async ({ page }) => {
    // Navigate with query parameters
    await page.goto('https://www.example.com?search=playwright&type=test');
    
    // Verify URL contains parameters
    expect(page.url()).toContain('search=playwright');
    expect(page.url()).toContain('type=test');
  });

  test('set viewport size', async ({ page }) => {
    // Set a custom viewport size
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('https://playwright.dev');
    
    // Verify viewport
    const viewportSize = page.viewportSize();
    expect(viewportSize?.width).toBe(1280);
    expect(viewportSize?.height).toBe(720);
  });
});
