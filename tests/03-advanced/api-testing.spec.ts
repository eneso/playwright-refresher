import { test, expect, request } from '@playwright/test';

/**
 * API Testing
 * Demonstrates how to test REST APIs with Playwright
 */

test.describe('API Testing', () => {
  test('GET request', async ({ request }) => {
    // Make GET request
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    // Check status
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    // Parse JSON response
    const data = await response.json();
    
    // Verify response data
    expect(data).toHaveProperty('id', 1);
    expect(data).toHaveProperty('userId');
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('body');
  });

  test('GET request with query parameters', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        userId: 1
      }
    });
    
    expect(response.ok()).toBeTruthy();
    
    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    
    // All posts should belong to userId 1
    posts.forEach((post: any) => {
      expect(post.userId).toBe(1);
    });
  });

  test('POST request', async ({ request }) => {
    const newPost = {
      title: 'Test Post',
      body: 'This is a test post',
      userId: 1
    };
    
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: newPost
    });
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
    
    const data = await response.json();
    expect(data).toMatchObject(newPost);
    expect(data).toHaveProperty('id');
  });

  test('PUT request', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated body',
      userId: 1
    };
    
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: updatedPost
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data).toMatchObject(updatedPost);
  });

  test('PATCH request', async ({ request }) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
      data: {
        title: 'Patched Title'
      }
    });
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.title).toBe('Patched Title');
  });

  test('DELETE request', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });

  test('custom headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
      headers: {
        'Accept': 'application/json',
        'X-Custom-Header': 'custom-value'
      }
    });
    
    expect(response.ok()).toBeTruthy();
  });

  test('authentication with headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
      headers: {
        'Authorization': 'Bearer fake-token-for-demo'
      }
    });
    
    // Note: This endpoint doesn't actually require auth
    expect(response.ok()).toBeTruthy();
  });

  test('check response headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');
  });

  test('handle different status codes', async ({ request }) => {
    // 404 Not Found
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/999999');
    
    expect(response.status()).toBe(404);
    expect(response.ok()).toBeFalsy();
  });

  test('response time check', async ({ request }) => {
    const startTime = Date.now();
    
    await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    // Response should be quick (less than 5 seconds)
    expect(responseTime).toBeLessThan(5000);
    console.log(`Response time: ${responseTime}ms`);
  });

  test('validate JSON schema', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json();
    
    // Check required fields exist
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('userId');
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('body');
    
    // Check types
    expect(typeof data.id).toBe('number');
    expect(typeof data.userId).toBe('number');
    expect(typeof data.title).toBe('string');
    expect(typeof data.body).toBe('string');
  });

  test('test array response', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);
    
    // Check first item structure
    expect(posts[0]).toHaveProperty('id');
    expect(posts[0]).toHaveProperty('title');
  });

  test('multipart form data', async ({ request }) => {
    // Example of sending multipart/form-data
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      multipart: {
        title: 'Test',
        body: 'Body',
        userId: '1'
      }
    });
    
    expect(response.status()).toBe(201);
  });

  test('request timeout', async ({ request }) => {
    try {
      await request.get('https://jsonplaceholder.typicode.com/posts', {
        timeout: 1 // Very short timeout to trigger error
      });
    } catch (error) {
      expect(error).toBeTruthy();
    }
  });

  test('follow redirects', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
      maxRedirects: 5
    });
    
    expect(response.ok()).toBeTruthy();
  });

  test('API context reuse', async () => {
    // Create a reusable API request context
    const apiContext = await request.newContext({
      baseURL: 'https://jsonplaceholder.typicode.com',
      extraHTTPHeaders: {
        'Accept': 'application/json'
      }
    });
    
    // Use the context for multiple requests
    const response1 = await apiContext.get('/posts/1');
    expect(response1.ok()).toBeTruthy();
    
    const response2 = await apiContext.get('/posts/2');
    expect(response2.ok()).toBeTruthy();
    
    await apiContext.dispose();
  });

  test('combine UI and API testing', async ({ page, request }) => {
    // Make API request to create data
    const newPost = {
      title: 'API Created Post',
      body: 'This post was created via API',
      userId: 1
    };
    
    const apiResponse = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: newPost
    });
    
    expect(apiResponse.ok()).toBeTruthy();
    const createdPost = await apiResponse.json();
    
    // Then verify in UI
    await page.goto('https://jsonplaceholder.typicode.com');
    
    // This demonstrates how to combine API and UI testing
    console.log('Created post via API:', createdPost.id);
  });

  test('parallel API requests', async ({ request }) => {
    // Make multiple requests in parallel
    const responses = await Promise.all([
      request.get('https://jsonplaceholder.typicode.com/posts/1'),
      request.get('https://jsonplaceholder.typicode.com/posts/2'),
      request.get('https://jsonplaceholder.typicode.com/posts/3')
    ]);
    
    // Verify all succeeded
    responses.forEach(response => {
      expect(response.ok()).toBeTruthy();
    });
    
    // Get all data
    const data = await Promise.all(responses.map(r => r.json()));
    
    expect(data).toHaveLength(3);
    expect(data[0].id).toBe(1);
    expect(data[1].id).toBe(2);
    expect(data[2].id).toBe(3);
  });

  test('test GraphQL API', async ({ request }) => {
    // Example GraphQL request structure
    const query = `
      query {
        user(id: 1) {
          id
          name
          email
        }
      }
    `;
    
    // This is a mock example - actual GraphQL endpoint would be different
    const response = await request.post('https://example.com/graphql', {
      data: {
        query: query
      }
    });
    
    // Note: This endpoint doesn't actually exist
    // This is just to show the structure of a GraphQL request
  });
});
