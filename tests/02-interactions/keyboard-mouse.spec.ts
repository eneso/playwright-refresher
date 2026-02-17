import { test, expect } from '@playwright/test';

/**
 * Keyboard and Mouse Actions
 * Demonstrates advanced keyboard and mouse interactions
 */

test.describe('Keyboard and Mouse Actions', () => {
  test('keyboard press sequences', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    await input.focus();
    
    // Press individual keys
    await page.keyboard.press('A');
    await page.keyboard.press('B');
    await page.keyboard.press('C');
    
    await expect(input).toHaveValue('ABC');
  });

  test('keyboard type method', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    await input.focus();
    
    // Type entire string
    await page.keyboard.type('Hello World');
    
    await expect(input).toHaveValue('Hello World');
  });

  test('keyboard special keys', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Type and use special keys
    await input.fill('Task 1');
    await page.keyboard.press('Enter');
    
    await input.fill('Task 2');
    await page.keyboard.press('Escape'); // Cancel
    
    // Verify only first task was added
    await expect(page.locator('.todo-list li')).toHaveCount(1);
  });

  test('keyboard combinations', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Some text');
    
    // Select all (Ctrl+A or Cmd+A)
    await page.keyboard.press('Control+A');
    
    // Copy (Ctrl+C or Cmd+C)
    await page.keyboard.press('Control+C');
    
    // Clear field
    await input.clear();
    
    // Paste (Ctrl+V or Cmd+V)
    await page.keyboard.press('Control+V');
    
    await expect(input).toHaveValue('Some text');
  });

  test('arrow key navigation', async ({ page }) => {
    await page.setContent(`
      <input type="text" id="input1" />
      <input type="text" id="input2" />
      <input type="text" id="input3" />
    `);
    
    // Focus first input
    await page.focus('#input1');
    
    // Navigate with Tab
    await page.keyboard.press('Tab');
    await expect(page.locator('#input2')).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.locator('#input3')).toBeFocused();
    
    // Navigate back with Shift+Tab
    await page.keyboard.press('Shift+Tab');
    await expect(page.locator('#input2')).toBeFocused();
  });

  test('mouse hover', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const link = page.getByRole('link', { name: 'Get started' }).first();
    
    // Hover over element
    await link.hover();
    
    // Verify element is hovered (if there's a visual change)
    // This is more for demonstration; real tests would check CSS changes
    await expect(link).toBeVisible();
  });

  test('mouse click at coordinates', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Click at specific screen coordinates
    await page.mouse.click(100, 100);
  });

  test('mouse drag and drop', async ({ page }) => {
    await page.setContent(`
      <div id="draggable" style="width: 100px; height: 100px; background: red; cursor: move;">
        Drag me
      </div>
      <div id="dropzone" style="width: 200px; height: 200px; background: blue; margin-top: 20px;">
        Drop here
      </div>
    `);
    
    const draggable = page.locator('#draggable');
    const dropzone = page.locator('#dropzone');
    
    // Drag and drop
    await draggable.dragTo(dropzone);
  });

  test('mouse move', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    // Move mouse to specific position
    await page.mouse.move(100, 100);
    
    // Click at current position
    await page.mouse.click(100, 100);
  });

  test('mouse wheel scroll', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Scroll down
    await page.mouse.wheel(0, 500);
    
    // Wait a bit to see the scroll
    await page.waitForTimeout(500);
    
    // Scroll up
    await page.mouse.wheel(0, -300);
  });

  test('page scroll', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Scroll to top
    await page.evaluate(() => window.scrollTo(0, 0));
  });

  test('scroll element into view', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Find an element that might be off-screen
    const footer = page.locator('footer').first();
    
    // Scroll element into view
    await footer.scrollIntoViewIfNeeded();
    
    // Verify it's visible
    await expect(footer).toBeVisible();
  });

  test('mouse down and up', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const element = page.locator('h1');
    
    // Get element position
    const box = await element.boundingBox();
    if (box) {
      // Mouse down
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      
      // Mouse up
      await page.mouse.up();
    }
  });

  test('text selection with mouse', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const paragraph = page.locator('p').first();
    const box = await paragraph.boundingBox();
    
    if (box) {
      // Click and drag to select text
      await page.mouse.move(box.x, box.y);
      await page.mouse.down();
      await page.mouse.move(box.x + 100, box.y);
      await page.mouse.up();
    }
  });

  test('keyboard insert text', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    await input.focus();
    
    // Insert text at cursor position
    await page.keyboard.insertText('Inserted text');
    
    await expect(input).toHaveValue('Inserted text');
  });

  test('keyboard down and up', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    await input.focus();
    
    // Press and hold Shift
    await page.keyboard.down('Shift');
    
    // Type while Shift is held
    await page.keyboard.press('KeyA');
    
    // Release Shift
    await page.keyboard.up('Shift');
    
    await expect(input).toHaveValue('A');
  });

  test('double click with mouse', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add a todo
    await page.getByPlaceholder('What needs to be done?').fill('Test task');
    await page.keyboard.press('Enter');
    
    const todo = page.locator('.todo-list li label').first();
    const box = await todo.boundingBox();
    
    if (box) {
      // Double click using mouse
      await page.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2);
      
      // Verify edit mode
      await expect(page.locator('.editing')).toBeVisible();
    }
  });

  test('context menu with mouse', async ({ page }) => {
    await page.goto('https://www.example.com');
    
    const element = page.locator('h1');
    const box = await element.boundingBox();
    
    if (box) {
      // Right click (context menu)
      await page.mouse.click(
        box.x + box.width / 2, 
        box.y + box.height / 2, 
        { button: 'right' }
      );
    }
  });

  test('modifier keys with mouse clicks', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const link = page.getByRole('link', { name: 'API' }).first();
    
    // Ctrl+Click (opens in new tab)
    await link.click({ modifiers: ['Control'] });
    
    // Shift+Click
    await link.click({ modifiers: ['Shift'] });
    
    // Alt+Click
    await link.click({ modifiers: ['Alt'] });
  });
});
