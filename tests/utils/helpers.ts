/**
 * Test Utilities and Helper Functions
 */

import { Page, expect } from '@playwright/test';

/**
 * Wait for element to be stable (not moving)
 */
export async function waitForStable(page: Page, selector: string, timeout = 5000) {
  const element = page.locator(selector);
  let previousBox = await element.boundingBox();
  const startTime = Date.now();
  
  while (Date.now() - startTime < timeout) {
    await page.waitForTimeout(100);
    const currentBox = await element.boundingBox();
    
    if (previousBox && currentBox &&
        previousBox.x === currentBox.x &&
        previousBox.y === currentBox.y) {
      return;
    }
    
    previousBox = currentBox;
  }
  
  throw new Error(`Element ${selector} did not stabilize within ${timeout}ms`);
}

/**
 * Retry an action until it succeeds or timeout
 */
export async function retryAction<T>(
  action: () => Promise<T>,
  options: { retries?: number; delay?: number } = {}
): Promise<T> {
  const { retries = 3, delay = 1000 } = options;
  
  for (let i = 0; i < retries; i++) {
    try {
      return await action();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw new Error('Retry action failed');
}

/**
 * Wait for multiple conditions
 */
export async function waitForAll(page: Page, conditions: Array<() => Promise<any>>) {
  await Promise.all(conditions.map(condition => condition()));
}

/**
 * Get element text with retry
 */
export async function getTextContent(page: Page, selector: string): Promise<string> {
  return retryAction(async () => {
    const element = page.locator(selector);
    const text = await element.textContent();
    if (!text) throw new Error('No text content');
    return text;
  });
}

/**
 * Fill form with object data
 */
export async function fillForm(page: Page, formData: Record<string, string>) {
  for (const [key, value] of Object.entries(formData)) {
    await page.fill(`[name="${key}"]`, value);
  }
}

/**
 * Wait for URL to match pattern
 */
export async function waitForUrlPattern(page: Page, pattern: string | RegExp, timeout = 10000) {
  const startTime = Date.now();
  
  while (Date.now() - startTime < timeout) {
    const url = page.url();
    const matches = typeof pattern === 'string' 
      ? url.includes(pattern)
      : pattern.test(url);
    
    if (matches) return;
    
    await page.waitForTimeout(100);
  }
  
  throw new Error(`URL did not match pattern ${pattern} within ${timeout}ms`);
}

/**
 * Take screenshot with timestamp
 */
export async function screenshotWithTimestamp(page: Page, name: string) {
  const timestamp = new Date().toISOString().replace(/:/g, '-');
  await page.screenshot({ path: `test-results/screenshots/${name}-${timestamp}.png` });
}

/**
 * Scroll to bottom of page
 */
export async function scrollToBottom(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
}

/**
 * Scroll to top of page
 */
export async function scrollToTop(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
}

/**
 * Get all attributes of an element
 */
export async function getAttributes(page: Page, selector: string): Promise<Record<string, string>> {
  return await page.locator(selector).evaluate((element) => {
    const attrs: Record<string, string> = {};
    for (let i = 0; i < element.attributes.length; i++) {
      const attr = element.attributes[i];
      attrs[attr.name] = attr.value;
    }
    return attrs;
  });
}

/**
 * Wait for page to be fully loaded
 */
export async function waitForPageLoad(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForLoadState('domcontentloaded');
}

/**
 * Check if element exists without throwing
 */
export async function elementExists(page: Page, selector: string): Promise<boolean> {
  try {
    const count = await page.locator(selector).count();
    return count > 0;
  } catch {
    return false;
  }
}

/**
 * Get computed style of element
 */
export async function getComputedStyle(page: Page, selector: string, property: string): Promise<string> {
  return await page.locator(selector).evaluate((element, prop) => {
    return window.getComputedStyle(element).getPropertyValue(prop);
  }, property);
}

/**
 * Wait for animation to complete
 */
export async function waitForAnimation(page: Page, selector: string) {
  await page.locator(selector).evaluate((element) => {
    return Promise.all(
      element.getAnimations().map(animation => animation.finished)
    );
  });
}

/**
 * Execute JavaScript in page context
 */
export async function executeScript<T>(page: Page, script: string, ...args: any[]): Promise<T> {
  return await page.evaluate(new Function(`return ${script}`)(), ...args);
}

/**
 * Clear all cookies
 */
export async function clearCookies(page: Page) {
  const context = page.context();
  await context.clearCookies();
}

/**
 * Set local storage item
 */
export async function setLocalStorage(page: Page, key: string, value: string) {
  await page.evaluate(([k, v]) => {
    localStorage.setItem(k, v);
  }, [key, value]);
}

/**
 * Get local storage item
 */
export async function getLocalStorage(page: Page, key: string): Promise<string | null> {
  return await page.evaluate((k) => {
    return localStorage.getItem(k);
  }, key);
}

/**
 * Clear local storage
 */
export async function clearLocalStorage(page: Page) {
  await page.evaluate(() => {
    localStorage.clear();
  });
}

/**
 * Set session storage item
 */
export async function setSessionStorage(page: Page, key: string, value: string) {
  await page.evaluate(([k, v]) => {
    sessionStorage.setItem(k, v);
  }, [key, value]);
}

/**
 * Generate random string
 */
export function randomString(length: number = 10): string {
  return Math.random().toString(36).substring(2, length + 2);
}

/**
 * Generate random email
 */
export function randomEmail(): string {
  return `test-${randomString()}@example.com`;
}

/**
 * Wait for element count to match
 */
export async function waitForElementCount(
  page: Page, 
  selector: string, 
  count: number, 
  timeout = 5000
) {
  const startTime = Date.now();
  
  while (Date.now() - startTime < timeout) {
    const currentCount = await page.locator(selector).count();
    if (currentCount === count) return;
    await page.waitForTimeout(100);
  }
  
  const actualCount = await page.locator(selector).count();
  throw new Error(`Expected ${count} elements, found ${actualCount}`);
}

/**
 * Press key multiple times
 */
export async function pressKeyMultiple(page: Page, key: string, times: number) {
  for (let i = 0; i < times; i++) {
    await page.keyboard.press(key);
  }
}

/**
 * Hover over element and click
 */
export async function hoverAndClick(page: Page, selector: string) {
  const element = page.locator(selector);
  await element.hover();
  await element.click();
}

/**
 * Assert element has class
 */
export async function assertHasClass(page: Page, selector: string, className: string) {
  const element = page.locator(selector);
  await expect(element).toHaveClass(new RegExp(className));
}

/**
 * Assert element CSS property
 */
export async function assertCssProperty(
  page: Page, 
  selector: string, 
  property: string, 
  value: string
) {
  const actualValue = await getComputedStyle(page, selector, property);
  expect(actualValue).toBe(value);
}

/**
 * Measure performance timing
 */
export async function getPerformanceTiming(page: Page) {
  return await page.evaluate(() => {
    const timing = performance.timing;
    return {
      loadTime: timing.loadEventEnd - timing.navigationStart,
      domReadyTime: timing.domContentLoadedEventEnd - timing.navigationStart,
      responseTime: timing.responseEnd - timing.requestStart,
      renderTime: timing.domComplete - timing.domLoading
    };
  });
}
