import { test as base, expect } from '@playwright/test';
import { TodoPage } from '../page-objects/ExamplePages';

/**
 * Custom Fixtures
 * Demonstrates how to create and use custom fixtures in Playwright
 */

// Define custom fixture types
type CustomFixtures = {
  todoPage: TodoPage;
  authenticatedPage: any;
  testData: {
    username: string;
    password: string;
    todos: string[];
  };
};

// Extend base test with custom fixtures
const test = base.extend<CustomFixtures>({
  // TodoPage fixture - automatically creates TodoPage and navigates
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
    // Cleanup happens automatically
  },

  // Authenticated page fixture
  authenticatedPage: async ({ page }, use) => {
    // Perform authentication steps
    await page.goto('https://www.example.com');
    // Add authentication logic here
    // e.g., set cookies, local storage, etc.
    
    await use(page);
    
    // Cleanup: logout or clear session
  },

  // Test data fixture
  testData: async ({}, use) => {
    const data = {
      username: 'testuser',
      password: 'testpass123',
      todos: ['Task 1', 'Task 2', 'Task 3']
    };
    
    await use(data);
    
    // Cleanup test data if needed
  }
});

test.describe('Using Custom Fixtures', () => {
  test('use todoPage fixture', async ({ todoPage }) => {
    // TodoPage is already created and navigated
    await todoPage.addTodo('Fixture test');
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(1);
  });

  test('use multiple fixtures', async ({ todoPage, testData }) => {
    // Use test data fixture
    await todoPage.addMultipleTodos(testData.todos);
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(testData.todos.length);
  });

  test('fixtures are isolated per test', async ({ todoPage }) => {
    // Each test gets a fresh fixture instance
    const count = await todoPage.getTodoCount();
    expect(count).toBe(0);
  });
});

/**
 * Worker-scoped fixtures
 * Share fixtures across all tests in a worker
 */

type WorkerFixtures = {
  sharedData: string;
};

const testWithWorkerFixture = base.extend<{}, WorkerFixtures>({
  sharedData: [async ({}, use) => {
    // This runs once per worker
    const data = 'shared-across-tests';
    console.log('Worker fixture created');
    
    await use(data);
    
    console.log('Worker fixture cleaned up');
  }, { scope: 'worker' }]
});

testWithWorkerFixture.describe('Worker-scoped Fixtures', () => {
  testWithWorkerFixture('test 1 with shared data', async ({ sharedData }) => {
    expect(sharedData).toBe('shared-across-tests');
  });

  testWithWorkerFixture('test 2 with shared data', async ({ sharedData }) => {
    expect(sharedData).toBe('shared-across-tests');
  });
});

/**
 * Automatic fixtures (auto-run)
 */

type AutoFixtures = {
  autoLogger: void;
};

const testWithAutoFixture = base.extend<AutoFixtures>({
  autoLogger: [async ({}, use, testInfo) => {
    console.log(`Starting test: ${testInfo.title}`);
    const startTime = Date.now();
    
    await use();
    
    const duration = Date.now() - startTime;
    console.log(`Finished test: ${testInfo.title} (${duration}ms)`);
  }, { auto: true }]
});

testWithAutoFixture.describe('Auto Fixtures', () => {
  testWithAutoFixture('test with auto logger', async ({ page }) => {
    // autoLogger runs automatically
    await page.goto('https://www.example.com');
  });
});

/**
 * Fixture dependencies
 */

type DependentFixtures = {
  baseUrl: string;
  apiClient: any;
};

const testWithDependencies = base.extend<DependentFixtures>({
  baseUrl: async ({}, use) => {
    const url = 'https://api.example.com';
    await use(url);
  },

  apiClient: async ({ baseUrl }, use) => {
    // apiClient depends on baseUrl
    const client = {
      baseUrl,
      get: async (endpoint: string) => {
        return fetch(`${baseUrl}${endpoint}`);
      }
    };
    
    await use(client);
  }
});

testWithDependencies.describe('Dependent Fixtures', () => {
  testWithDependencies('use dependent fixtures', async ({ apiClient }) => {
    expect(apiClient.baseUrl).toBe('https://api.example.com');
  });
});

/**
 * Conditional fixtures
 */

type ConditionalFixtures = {
  slowMoPage: any;
};

const testWithConditional = base.extend<ConditionalFixtures>({
  slowMoPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      // Slow down operations by 100ms
      slowMo: 100
    });
    
    const page = await context.newPage();
    await use(page);
    
    await context.close();
  }
});

testWithConditional.describe('Conditional Fixtures', () => {
  testWithConditional('use slow motion page', async ({ slowMoPage }) => {
    await slowMoPage.goto('https://www.example.com');
    // All actions will be slowed down
  });
});

/**
 * Fixture with setup and teardown
 */

type DatabaseFixture = {
  db: {
    query: (sql: string) => Promise<any[]>;
    close: () => Promise<void>;
  };
};

const testWithDatabase = base.extend<DatabaseFixture>({
  db: async ({}, use) => {
    // Setup: connect to database
    const db = {
      query: async (sql: string) => {
        // Mock database query
        console.log('Executing query:', sql);
        return [];
      },
      close: async () => {
        console.log('Closing database connection');
      }
    };
    
    console.log('Database connected');
    
    // Provide the fixture to the test
    await use(db);
    
    // Teardown: close database connection
    await db.close();
  }
});

testWithDatabase.describe('Database Fixtures', () => {
  testWithDatabase('use database fixture', async ({ db }) => {
    const results = await db.query('SELECT * FROM users');
    expect(Array.isArray(results)).toBe(true);
  });
});

export { test };
