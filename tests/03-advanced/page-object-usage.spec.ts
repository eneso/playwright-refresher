import { test, expect } from '@playwright/test';
import { TodoPage } from '../page-objects/ExamplePages';

/**
 * Page Object Model Usage
 * Demonstrates how to use page objects in tests
 */

test.describe('Todo App with Page Objects', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('add a single todo', async () => {
    await todoPage.addTodo('Buy groceries');
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(1);
    
    const text = await todoPage.getTodoText(0);
    expect(text).toBe('Buy groceries');
  });

  test('add multiple todos', async () => {
    const todos = ['Task 1', 'Task 2', 'Task 3'];
    await todoPage.addMultipleTodos(todos);
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(3);
    
    const allTexts = await todoPage.getAllTodoTexts();
    expect(allTexts).toEqual(todos);
  });

  test('complete a todo', async () => {
    await todoPage.addTodo('Complete this task');
    
    await todoPage.completeTodo(0);
    
    const isCompleted = await todoPage.isTodoCompleted(0);
    expect(isCompleted).toBe(true);
  });

  test('uncomplete a todo', async () => {
    await todoPage.addTodo('Toggle this task');
    
    // Complete it
    await todoPage.completeTodo(0);
    expect(await todoPage.isTodoCompleted(0)).toBe(true);
    
    // Uncomplete it
    await todoPage.uncompleteTodo(0);
    expect(await todoPage.isTodoCompleted(0)).toBe(false);
  });

  test('delete a todo', async () => {
    await todoPage.addTodo('Delete me');
    expect(await todoPage.getTodoCount()).toBe(1);
    
    await todoPage.deleteTodo(0);
    expect(await todoPage.getTodoCount()).toBe(0);
  });

  test('edit a todo', async () => {
    await todoPage.addTodo('Original text');
    
    await todoPage.editTodo(0, 'Edited text');
    
    const text = await todoPage.getTodoText(0);
    expect(text).toBe('Edited text');
  });

  test('filter active todos', async () => {
    await todoPage.addMultipleTodos(['Task 1', 'Task 2', 'Task 3']);
    
    // Complete first todo
    await todoPage.completeTodo(0);
    
    // Filter to show only active
    await todoPage.filterActive();
    
    // Should show 2 active todos
    const remaining = await todoPage.getRemainingCount();
    expect(remaining).toBe(2);
  });

  test('filter completed todos', async () => {
    await todoPage.addMultipleTodos(['Task 1', 'Task 2', 'Task 3']);
    
    // Complete two todos
    await todoPage.completeTodo(0);
    await todoPage.completeTodo(1);
    
    // Filter to show only completed
    await todoPage.filterCompleted();
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(2);
  });

  test('clear completed todos', async () => {
    await todoPage.addMultipleTodos(['Task 1', 'Task 2', 'Task 3']);
    
    // Complete all todos
    await todoPage.completeTodo(0);
    await todoPage.completeTodo(1);
    await todoPage.completeTodo(2);
    
    // Clear completed
    await todoPage.clearCompleted();
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(0);
  });

  test('toggle all todos', async () => {
    await todoPage.addMultipleTodos(['Task 1', 'Task 2', 'Task 3']);
    
    // Toggle all to completed
    await todoPage.toggleAllTodos();
    
    // Verify all are completed
    for (let i = 0; i < 3; i++) {
      const isCompleted = await todoPage.isTodoCompleted(i);
      expect(isCompleted).toBe(true);
    }
    
    // Toggle all back to active
    await todoPage.toggleAllTodos();
    
    // Verify all are active
    for (let i = 0; i < 3; i++) {
      const isCompleted = await todoPage.isTodoCompleted(i);
      expect(isCompleted).toBe(false);
    }
  });

  test('remaining count updates correctly', async () => {
    await todoPage.addMultipleTodos(['Task 1', 'Task 2', 'Task 3']);
    
    // Initially 3 remaining
    expect(await todoPage.getRemainingCount()).toBe(3);
    
    // Complete one
    await todoPage.completeTodo(0);
    expect(await todoPage.getRemainingCount()).toBe(2);
    
    // Complete another
    await todoPage.completeTodo(1);
    expect(await todoPage.getRemainingCount()).toBe(1);
    
    // Complete last one
    await todoPage.completeTodo(2);
    expect(await todoPage.getRemainingCount()).toBe(0);
  });
});
