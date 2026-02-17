import { test, expect } from '@playwright/test';
import * as helpers from '../utils/helpers';

/**
 * Helper Functions Usage Examples
 * Demonstrates how to use utility helpers in tests
 */

test.describe('Using Helper Functions', () => {
  test('use fillForm helper', async ({ page }) => {
    await page.setContent(`
      <form>
        <input name="username" />
        <input name="email" />
        <input name="password" type="password" />
      </form>
    `);
    
    await helpers.fillForm(page, {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    });
    
    await expect(page.locator('[name="username"]')).toHaveValue('testuser');
    await expect(page.locator('[name="email"]')).toHaveValue('test@example.com');
  });

  test('use retryAction helper', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const title = await helpers.retryAction(async () => {
      return await page.title();
    }, { retries: 3, delay: 500 });
    
    expect(title).toBeTruthy();
  });

  test('use elementExists helper', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const exists = await helpers.elementExists(page, 'h1');
    expect(exists).toBe(true);
    
    const notExists = await helpers.elementExists(page, '.non-existent');
    expect(notExists).toBe(false);
  });

  test('use scrolling helpers', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Scroll to bottom
    await helpers.scrollToBottom(page);
    await page.waitForTimeout(500);
    
    // Scroll to top
    await helpers.scrollToTop(page);
    await page.waitForTimeout(500);
  });

  test('use local storage helpers', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Set local storage
    await helpers.setLocalStorage(page, 'testKey', 'testValue');
    
    // Get local storage
    const value = await helpers.getLocalStorage(page, 'testKey');
    expect(value).toBe('testValue');
    
    // Clear local storage
    await helpers.clearLocalStorage(page);
    const cleared = await helpers.getLocalStorage(page, 'testKey');
    expect(cleared).toBeNull();
  });

  test('use random generators', async ({ page }) => {
    const randomStr = helpers.randomString(10);
    expect(randomStr.length).toBeLessThanOrEqual(10);
    
    const email = helpers.randomEmail();
    expect(email).toContain('@example.com');
    
    console.log('Random string:', randomStr);
    console.log('Random email:', email);
  });

  test('use getAttributes helper', async ({ page }) => {
    await page.setContent(`
      <div id="test" class="example" data-value="123">Test</div>
    `);
    
    const attributes = await helpers.getAttributes(page, '#test');
    
    expect(attributes.id).toBe('test');
    expect(attributes.class).toBe('example');
    expect(attributes['data-value']).toBe('123');
  });

  test('use getComputedStyle helper', async ({ page }) => {
    await page.setContent(`
      <div id="test" style="color: red; font-size: 16px;">Test</div>
    `);
    
    const color = await helpers.getComputedStyle(page, '#test', 'color');
    const fontSize = await helpers.getComputedStyle(page, '#test', 'font-size');
    
    expect(color).toBeTruthy();
    expect(fontSize).toBeTruthy();
  });

  test('use waitForElementCount helper', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add todos
    for (let i = 1; i <= 3; i++) {
      await page.getByPlaceholder('What needs to be done?').fill(`Task ${i}`);
      await page.keyboard.press('Enter');
    }
    
    // Wait for exactly 3 todos
    await helpers.waitForElementCount(page, '.todo-list li', 3);
    
    const count = await page.locator('.todo-list li').count();
    expect(count).toBe(3);
  });

  test('use pressKeyMultiple helper', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('A');
    
    // Press backspace 3 times
    await helpers.pressKeyMultiple(page, 'Backspace', 3);
  });

  test('use hoverAndClick helper', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    await helpers.hoverAndClick(page, 'a');
  });

  test('use assertHasClass helper', async ({ page }) => {
    await page.setContent(`
      <div class="test-class other-class">Test</div>
    `);
    
    await helpers.assertHasClass(page, 'div', 'test-class');
  });

  test('get performance metrics', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const timing = await helpers.getPerformanceTiming(page);
    
    console.log('Performance metrics:', timing);
    expect(timing.loadTime).toBeGreaterThan(0);
  });

  test('use session storage helpers', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    await helpers.setSessionStorage(page, 'sessionKey', 'sessionValue');
    
    const value = await page.evaluate(() => {
      return sessionStorage.getItem('sessionKey');
    });
    
    expect(value).toBe('sessionValue');
  });

  test('clear cookies helper', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Set a cookie
    await page.context().addCookies([{
      name: 'testCookie',
      value: 'testValue',
      domain: 'example.com',
      path: '/'
    }]);
    
    // Clear all cookies
    await helpers.clearCookies(page);
    
    const cookies = await page.context().cookies();
    expect(cookies.length).toBe(0);
  });

  test('wait for page load helper', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    await helpers.waitForPageLoad(page);
    
    // Page should be fully loaded
    await expect(page).toHaveTitle(/Playwright/);
  });
});
