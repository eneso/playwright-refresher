import { test, expect } from '@playwright/test';
import path from 'path';

/**
 * Screenshot and Video Capabilities
 * Demonstrates how to capture screenshots and videos
 */

test.describe('Screenshots and Videos', () => {
  test('take full page screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Take screenshot of entire page
    await page.screenshot({ path: 'test-results/screenshots/full-page.png', fullPage: true });
  });

  test('take viewport screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Take screenshot of current viewport only
    await page.screenshot({ path: 'test-results/screenshots/viewport.png' });
  });

  test('take element screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Take screenshot of specific element
    const element = page.locator('h1').first();
    await element.screenshot({ path: 'test-results/screenshots/element.png' });
  });

  test('screenshot with quality settings', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // JPEG screenshot with quality setting
    await page.screenshot({ 
      path: 'test-results/screenshots/quality.jpg',
      type: 'jpeg',
      quality: 50 // 0-100, only for JPEG
    });
  });

  test('screenshot without saving to file', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Get screenshot as buffer
    const screenshot = await page.screenshot();
    
    // Buffer can be used for comparison or uploaded somewhere
    expect(screenshot).toBeTruthy();
    expect(screenshot.length).toBeGreaterThan(0);
  });

  test('screenshot with clip region', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Screenshot specific region
    await page.screenshot({
      path: 'test-results/screenshots/clip.png',
      clip: {
        x: 0,
        y: 0,
        width: 500,
        height: 500
      }
    });
  });

  test('screenshot with omitted background', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Transparent background (PNG only)
    await page.screenshot({
      path: 'test-results/screenshots/transparent.png',
      omitBackground: true
    });
  });

  test('visual regression testing', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Compare screenshot with baseline
    // On first run, creates baseline; subsequent runs compare
    await expect(page).toHaveScreenshot('example-baseline.png');
  });

  test('element visual regression', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const heading = page.locator('h1');
    
    // Compare element screenshot with baseline
    await expect(heading).toHaveScreenshot('heading-baseline.png');
  });

  test('screenshot with custom threshold', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Allow small visual differences
    await expect(page).toHaveScreenshot('flexible-comparison.png', {
      maxDiffPixels: 100
    });
  });

  test('screenshot on failure (automatic)', async ({ page }) => {
    // Configure in playwright.config.ts: screenshot: 'only-on-failure'
    await page.goto('https://www.example.com');
    
    // This is configured globally in playwright.config.ts
    // Screenshots are automatically taken on test failure
    await expect(page).toHaveTitle('Example Domain');
  });

  test('multiple screenshots in sequence', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Screenshot 1: Initial state
    await page.screenshot({ path: 'test-results/screenshots/todo-initial.png' });
    
    // Add a todo
    await page.getByPlaceholder('What needs to be done?').fill('Task 1');
    await page.keyboard.press('Enter');
    
    // Screenshot 2: After adding todo
    await page.screenshot({ path: 'test-results/screenshots/todo-added.png' });
    
    // Complete the todo
    await page.locator('.toggle').first().click();
    
    // Screenshot 3: After completing todo
    await page.screenshot({ path: 'test-results/screenshots/todo-completed.png' });
  });

  test('screenshot with mask', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Mask dynamic elements before screenshot
    await expect(page).toHaveScreenshot('masked-screenshot.png', {
      mask: [page.locator('.dynamic-element')],
    });
  });

  test('screenshot with animation disabled', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Disable CSS animations for consistent screenshots
    await expect(page).toHaveScreenshot('no-animations.png', {
      animations: 'disabled'
    });
  });

  test('screenshot with scale', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Screenshot with device scale factor
    await page.screenshot({
      path: 'test-results/screenshots/scaled.png',
      scale: 'css' // or 'device'
    });
  });
});

// Note: Video recording is configured in playwright.config.ts
// Videos are automatically recorded based on configuration
test.describe('Video Recording', () => {
  test('video recording (configured globally)', async ({ page }) => {
    // Video recording is configured in playwright.config.ts
    // video: 'retain-on-failure' or 'on' or 'off'
    
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // All actions are recorded
    await page.getByPlaceholder('What needs to be done?').fill('Task 1');
    await page.keyboard.press('Enter');
    
    await page.getByPlaceholder('What needs to be done?').fill('Task 2');
    await page.keyboard.press('Enter');
    
    // Video will be saved to test-results directory
  });

  test('access video path', async ({ page }, testInfo) => {
    await page.goto('https://www.example.com');
    
    // Perform some actions
    await page.click('a');
    
    // Video path can be accessed in afterEach hook or after test
    // The path is available in testInfo.attachments
  });
});
