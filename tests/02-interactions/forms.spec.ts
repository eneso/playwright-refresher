import { test, expect } from '@playwright/test';

/**
 * Form Interactions
 * Demonstrates how to interact with various form elements
 */

test.describe('Form Interactions', () => {
  test('fill text input', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Fill input field
    await input.fill('Buy groceries');
    
    // Verify value
    await expect(input).toHaveValue('Buy groceries');
  });

  test('type with keyboard events', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Type with delay between keystrokes (simulates real typing)
    await input.type('Write code', { delay: 100 });
    
    // Verify value
    await expect(input).toHaveValue('Write code');
  });

  test('clear input field', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Fill and then clear
    await input.fill('Temporary text');
    await input.clear();
    
    // Verify empty
    await expect(input).toHaveValue('');
  });

  test('press specific keys', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Fill input
    await input.fill('Task 1');
    
    // Press Enter key
    await page.keyboard.press('Enter');
    
    // Verify todo was added
    await expect(page.locator('.todo-list li')).toHaveCount(1);
  });

  test('keyboard shortcuts', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const input = page.getByPlaceholder('What needs to be done?');
    
    // Type text
    await input.fill('Some text to select');
    
    // Select all with Ctrl+A (Cmd+A on Mac)
    await input.press('Control+A');
    
    // Delete selected text
    await page.keyboard.press('Backspace');
    
    await expect(input).toHaveValue('');
  });

  test('checkbox interactions', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add a todo
    await page.getByPlaceholder('What needs to be done?').fill('Test task');
    await page.keyboard.press('Enter');
    
    const checkbox = page.locator('.toggle').first();
    
    // Check checkbox
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    
    // Uncheck checkbox
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
    
    // Toggle checkbox (check if unchecked, uncheck if checked)
    await checkbox.click();
    await expect(checkbox).toBeChecked();
  });

  test('radio button selection', async ({ page }) => {
    // Create a simple test page with radio buttons
    await page.setContent(`
      <form>
        <input type="radio" name="color" value="red" id="red">
        <label for="red">Red</label>
        <input type="radio" name="color" value="blue" id="blue">
        <label for="blue">Blue</label>
        <input type="radio" name="color" value="green" id="green">
        <label for="green">Green</label>
      </form>
    `);
    
    // Select radio button
    await page.locator('#blue').check();
    
    // Verify selection
    await expect(page.locator('#blue')).toBeChecked();
    await expect(page.locator('#red')).not.toBeChecked();
  });

  test('dropdown/select interactions', async ({ page }) => {
    // Create a test page with select element
    await page.setContent(`
      <select id="colors">
        <option value="">Select a color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
      </select>
    `);
    
    const select = page.locator('#colors');
    
    // Select by value
    await select.selectOption('blue');
    await expect(select).toHaveValue('blue');
    
    // Select by label
    await select.selectOption({ label: 'Red' });
    await expect(select).toHaveValue('red');
    
    // Select by index
    await select.selectOption({ index: 3 });
    await expect(select).toHaveValue('green');
  });

  test('multi-select dropdown', async ({ page }) => {
    await page.setContent(`
      <select id="colors" multiple>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
      </select>
    `);
    
    const select = page.locator('#colors');
    
    // Select multiple options
    await select.selectOption(['red', 'blue', 'green']);
    
    // Verify all are selected
    const selectedValues = await select.evaluate((el: HTMLSelectElement) => 
      Array.from(el.selectedOptions).map(option => option.value)
    );
    
    expect(selectedValues).toEqual(['red', 'blue', 'green']);
  });

  test('file upload', async ({ page }) => {
    await page.setContent(`
      <input type="file" id="fileInput" />
    `);
    
    // Upload a file
    const fileInput = page.locator('#fileInput');
    await fileInput.setInputFiles('./package.json');
    
    // Verify file is selected
    const fileName = await fileInput.evaluate((el: HTMLInputElement) => 
      el.files?.[0]?.name
    );
    expect(fileName).toBe('package.json');
  });

  test('multiple file upload', async ({ page }) => {
    await page.setContent(`
      <input type="file" id="fileInput" multiple />
    `);
    
    // Upload multiple files
    const fileInput = page.locator('#fileInput');
    await fileInput.setInputFiles(['./package.json', './tsconfig.json']);
    
    // Verify files are selected
    const fileCount = await fileInput.evaluate((el: HTMLInputElement) => 
      el.files?.length
    );
    expect(fileCount).toBe(2);
  });

  test('textarea interactions', async ({ page }) => {
    await page.setContent(`
      <textarea id="description" placeholder="Enter description"></textarea>
    `);
    
    const textarea = page.locator('#description');
    
    // Fill with multi-line text
    await textarea.fill('Line 1\nLine 2\nLine 3');
    
    // Verify value
    await expect(textarea).toHaveValue('Line 1\nLine 2\nLine 3');
  });

  test('form submission', async ({ page }) => {
    await page.setContent(`
      <form id="testForm" onsubmit="return false;">
        <input type="text" name="username" id="username" />
        <input type="password" name="password" id="password" />
        <button type="submit">Submit</button>
      </form>
    `);
    
    // Fill form fields
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password123');
    
    // Submit form by clicking button
    await page.click('button[type="submit"]');
    
    // Alternative: submit form programmatically
    await page.locator('#testForm').evaluate((form: HTMLFormElement) => form.submit());
  });

  test('autofill and autocomplete', async ({ page }) => {
    await page.setContent(`
      <input type="text" id="search" list="suggestions" />
      <datalist id="suggestions">
        <option value="Apple">
        <option value="Banana">
        <option value="Cherry">
      </datalist>
    `);
    
    const input = page.locator('#search');
    
    // Type to trigger autocomplete
    await input.fill('App');
    
    // Select from autocomplete
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
  });

  test('date picker', async ({ page }) => {
    await page.setContent(`
      <input type="date" id="datePicker" />
    `);
    
    const datePicker = page.locator('#datePicker');
    
    // Set date value
    await datePicker.fill('2024-12-25');
    
    // Verify value
    await expect(datePicker).toHaveValue('2024-12-25');
  });

  test('contenteditable div', async ({ page }) => {
    await page.setContent(`
      <div id="editor" contenteditable="true">Initial content</div>
    `);
    
    const editor = page.locator('#editor');
    
    // Clear and fill
    await editor.clear();
    await editor.fill('New content');
    
    // Verify
    await expect(editor).toHaveText('New content');
  });

  test('focus and blur events', async ({ page }) => {
    await page.setContent(`
      <input type="text" id="input1" />
      <input type="text" id="input2" />
    `);
    
    const input1 = page.locator('#input1');
    const input2 = page.locator('#input2');
    
    // Focus on input1
    await input1.focus();
    await expect(input1).toBeFocused();
    
    // Focus on input2 (blurs input1)
    await input2.focus();
    await expect(input2).toBeFocused();
    await expect(input1).not.toBeFocused();
  });
});
