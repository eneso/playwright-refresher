import { test, expect, devices } from '@playwright/test';

/**
 * Mobile Emulation and Device Testing
 * Demonstrates how to test on different devices and viewports
 */

test.describe('Mobile Emulation', () => {
  test('emulate iPhone 12', async ({ browser }) => {
    // Create context with iPhone 12 configuration
    const context = await browser.newContext({
      ...devices['iPhone 12']
    });
    
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    
    // Verify mobile viewport
    const viewport = page.viewportSize();
    expect(viewport?.width).toBe(390);
    expect(viewport?.height).toBe(844);
    
    await context.close();
  });

  test('emulate Pixel 5', async ({ browser }) => {
    const context = await browser.newContext({
      ...devices['Pixel 5']
    });
    
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    
    // Check user agent
    const userAgent = await page.evaluate(() => navigator.userAgent);
    expect(userAgent).toContain('Android');
    
    await context.close();
  });

  test('emulate iPad', async ({ browser }) => {
    const context = await browser.newContext({
      ...devices['iPad Pro']
    });
    
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    
    const viewport = page.viewportSize();
    expect(viewport?.width).toBe(1024);
    
    await context.close();
  });

  test('custom mobile viewport', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 375, height: 667 }, // iPhone SE size
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15',
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true
    });
    
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    
    await expect(page).toHaveTitle(/Playwright/);
    
    await context.close();
  });

  test('test touch events', async ({ browser }) => {
    const context = await browser.newContext({
      ...devices['iPhone 12'],
      hasTouch: true
    });
    
    const page = await context.newPage();
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Tap instead of click on mobile
    await page.locator('input.new-todo').tap();
    await page.fill('input.new-todo', 'Mobile task');
    await page.keyboard.press('Enter');
    
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    
    await context.close();
  });

  test('landscape orientation', async ({ browser }) => {
    const context = await browser.newContext({
      ...devices['iPhone 12 landscape']
    });
    
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    
    const viewport = page.viewportSize();
    expect(viewport?.width).toBeGreaterThan(viewport?.height!);
    
    await context.close();
  });

  test('geolocation', async ({ browser }) => {
    const context = await browser.newContext({
      geolocation: { latitude: 40.7128, longitude: -74.0060 }, // New York
      permissions: ['geolocation']
    });
    
    const page = await context.newPage();
    
    // Navigate to a page that uses geolocation
    await page.goto('https://www.example.com');
    
    // Get geolocation
    const location = await page.evaluate(() => {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          position => resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }),
          error => reject(error)
        );
      });
    });
    
    expect(location).toEqual({ latitude: 40.7128, longitude: -74.0060 });
    
    await context.close();
  });

  test('change geolocation', async ({ browser }) => {
    const context = await browser.newContext({
      geolocation: { latitude: 40.7128, longitude: -74.0060 },
      permissions: ['geolocation']
    });
    
    const page = await context.newPage();
    await page.goto('https://www.example.com');
    
    // Change geolocation to London
    await context.setGeolocation({ latitude: 51.5074, longitude: -0.1278 });
    
    await context.close();
  });

  test('timezone emulation', async ({ browser }) => {
    const context = await browser.newContext({
      timezoneId: 'America/New_York'
    });
    
    const page = await context.newPage();
    await page.goto('https://www.example.com');
    
    // Check timezone
    const timezone = await page.evaluate(() => {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    });
    
    expect(timezone).toBe('America/New_York');
    
    await context.close();
  });

  test('locale emulation', async ({ browser }) => {
    const context = await browser.newContext({
      locale: 'fr-FR'
    });
    
    const page = await context.newPage();
    await page.goto('https://www.example.com');
    
    // Check locale
    const locale = await page.evaluate(() => navigator.language);
    expect(locale).toBe('fr-FR');
    
    await context.close();
  });

  test('color scheme preference', async ({ browser }) => {
    const context = await browser.newContext({
      colorScheme: 'dark'
    });
    
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    
    // Check if dark mode is active
    const isDark = await page.evaluate(() => {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });
    
    expect(isDark).toBe(true);
    
    await context.close();
  });

  test('reduced motion preference', async ({ browser }) => {
    const context = await browser.newContext({
      reducedMotion: 'reduce'
    });
    
    const page = await context.newPage();
    await page.goto('https://playwright.dev');
    
    const prefersReducedMotion = await page.evaluate(() => {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
    
    expect(prefersReducedMotion).toBe(true);
    
    await context.close();
  });

  test('offline mode', async ({ browser }) => {
    const context = await browser.newContext({
      offline: true
    });
    
    const page = await context.newPage();
    
    // Try to navigate while offline
    try {
      await page.goto('https://playwright.dev', { timeout: 5000 });
    } catch (error) {
      // Expected to fail
      expect(error).toBeTruthy();
    }
    
    // Go back online
    await context.setOffline(false);
    await page.goto('https://playwright.dev');
    
    await context.close();
  });

  test('custom user agent', async ({ browser }) => {
    const context = await browser.newContext({
      userAgent: 'My Custom Bot 1.0'
    });
    
    const page = await context.newPage();
    await page.goto('https://www.example.com');
    
    const userAgent = await page.evaluate(() => navigator.userAgent);
    expect(userAgent).toBe('My Custom Bot 1.0');
    
    await context.close();
  });

  test('device pixel ratio', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 2 // Retina display
    });
    
    const page = await context.newPage();
    await page.goto('https://www.example.com');
    
    const dpr = await page.evaluate(() => window.devicePixelRatio);
    expect(dpr).toBe(2);
    
    await context.close();
  });

  test('permissions', async ({ browser }) => {
    const context = await browser.newContext({
      permissions: ['notifications', 'camera', 'microphone']
    });
    
    const page = await context.newPage();
    await page.goto('https://www.example.com');
    
    // Check notification permission
    const permission = await page.evaluate(async () => {
      return await navigator.permissions.query({ name: 'notifications' as PermissionName });
    });
    
    expect(permission.state).toBe('granted');
    
    await context.close();
  });

  test('block permissions', async ({ browser }) => {
    const context = await browser.newContext({
      permissions: []
    });
    
    const page = await context.newPage();
    await page.goto('https://www.example.com');
    
    // All permissions should be denied
    await context.close();
  });

  test('test responsive design', async ({ page }) => {
    // Test different viewport sizes
    const sizes = [
      { width: 320, height: 568, name: 'Mobile' },
      { width: 768, height: 1024, name: 'Tablet' },
      { width: 1920, height: 1080, name: 'Desktop' }
    ];
    
    for (const size of sizes) {
      await page.setViewportSize({ width: size.width, height: size.height });
      await page.goto('https://playwright.dev');
      
      console.log(`Testing ${size.name}: ${size.width}x${size.height}`);
      
      // Verify page loads correctly at each size
      await expect(page).toHaveTitle(/Playwright/);
    }
  });
});
