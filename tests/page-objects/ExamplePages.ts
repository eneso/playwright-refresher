import { Page, Locator } from '@playwright/test';

/**
 * Example Page Object Model
 * Demonstrates how to create reusable page objects
 */

export class TodoPage {
  readonly page: Page;
  readonly todoInput: Locator;
  readonly todoList: Locator;
  readonly todoItems: Locator;
  readonly clearCompletedButton: Locator;
  readonly toggleAll: Locator;
  readonly activeFilter: Locator;
  readonly completedFilter: Locator;
  readonly allFilter: Locator;

  constructor(page: Page) {
    this.page = page;
    this.todoInput = page.getByPlaceholder('What needs to be done?');
    this.todoList = page.locator('.todo-list');
    this.todoItems = page.locator('.todo-list li');
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
    this.toggleAll = page.locator('.toggle-all');
    this.activeFilter = page.getByRole('link', { name: 'Active' });
    this.completedFilter = page.getByRole('link', { name: 'Completed' });
    this.allFilter = page.getByRole('link', { name: 'All' });
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  async addTodo(text: string) {
    await this.todoInput.fill(text);
    await this.page.keyboard.press('Enter');
  }

  async addMultipleTodos(todos: string[]) {
    for (const todo of todos) {
      await this.addTodo(todo);
    }
  }

  async completeTodo(index: number) {
    await this.todoItems.nth(index).locator('.toggle').check();
  }

  async uncompleteTodo(index: number) {
    await this.todoItems.nth(index).locator('.toggle').uncheck();
  }

  async deleteTodo(index: number) {
    const todo = this.todoItems.nth(index);
    await todo.hover();
    await todo.locator('.destroy').click();
  }

  async editTodo(index: number, newText: string) {
    const todo = this.todoItems.nth(index);
    await todo.dblclick();
    const input = todo.locator('.edit');
    await input.fill(newText);
    await this.page.keyboard.press('Enter');
  }

  async getTodoCount() {
    return await this.todoItems.count();
  }

  async getTodoText(index: number) {
    return await this.todoItems.nth(index).locator('label').textContent();
  }

  async getAllTodoTexts() {
    const count = await this.getTodoCount();
    const texts: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const text = await this.getTodoText(i);
      if (text) texts.push(text);
    }
    
    return texts;
  }

  async isTodoCompleted(index: number) {
    const checkbox = this.todoItems.nth(index).locator('.toggle');
    return await checkbox.isChecked();
  }

  async clearCompleted() {
    await this.clearCompletedButton.click();
  }

  async toggleAllTodos() {
    await this.toggleAll.click();
  }

  async filterActive() {
    await this.activeFilter.click();
  }

  async filterCompleted() {
    await this.completedFilter.click();
  }

  async filterAll() {
    await this.allFilter.click();
  }

  async getRemainingCount() {
    const counter = this.page.locator('.todo-count');
    const text = await counter.textContent();
    const match = text?.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }
}

/**
 * Example Login Page Object
 */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.error-message');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isErrorVisible() {
    return await this.errorMessage.isVisible();
  }
}

/**
 * Example Product Page Object
 */
export class ProductPage {
  readonly page: Page;
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly quantityInput: Locator;
  readonly cartCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitle = page.locator('h1.product-title');
    this.productPrice = page.locator('.product-price');
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    this.quantityInput = page.locator('#quantity');
    this.cartCount = page.locator('.cart-count');
  }

  async goto(productId: string) {
    await this.page.goto(`/product/${productId}`);
  }

  async getTitle() {
    return await this.productTitle.textContent();
  }

  async getPrice() {
    const priceText = await this.productPrice.textContent();
    return priceText ? parseFloat(priceText.replace('$', '')) : 0;
  }

  async setQuantity(quantity: number) {
    await this.quantityInput.fill(quantity.toString());
  }

  async addToCart(quantity: number = 1) {
    await this.setQuantity(quantity);
    await this.addToCartButton.click();
  }

  async getCartCount() {
    const countText = await this.cartCount.textContent();
    return countText ? parseInt(countText) : 0;
  }
}
