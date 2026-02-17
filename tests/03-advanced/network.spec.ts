import { test, expect } from '@playwright/test';

/**
 * Network Interception and Mocking
 * Demonstrates how to intercept, mock, and monitor network requests
 */

test.describe('Network Interception', () => {
  test('wait for specific network request', async ({ page }) => {
    // Start waiting for request before navigation
    const requestPromise = page.waitForRequest('https://playwright.dev/**');
    
    await page.goto('https://playwright.dev');
    
    // Wait for the request
    const request = await requestPromise;
    expect(request.url()).toContain('playwright.dev');
  });

  test('wait for response', async ({ page }) => {
    // Wait for specific response
    const responsePromise = page.waitForResponse('https://playwright.dev/**');
    
    await page.goto('https://playwright.dev');
    
    const response = await responsePromise;
    expect(response.status()).toBe(200);
  });

  test('intercept and log all requests', async ({ page }) => {
    const requests: string[] = [];
    
    // Listen to all requests
    page.on('request', request => {
      requests.push(request.url());
      console.log('Request:', request.url());
    });
    
    await page.goto('https://www.example.com');
    
    expect(requests.length).toBeGreaterThan(0);
  });

  test('intercept and log all responses', async ({ page }) => {
    const responses: number[] = [];
    
    // Listen to all responses
    page.on('response', response => {
      responses.push(response.status());
      console.log('Response:', response.url(), response.status());
    });
    
    await page.goto('https://www.example.com');
    
    expect(responses).toContain(200);
  });

  test('abort specific requests', async ({ page }) => {
    // Block images to speed up tests
    await page.route('**/*.{png,jpg,jpeg,gif,svg,webp}', route => route.abort());
    
    await page.goto('https://playwright.dev');
    
    // Page loads without images
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('mock API response', async ({ page }) => {
    // Intercept API call and return mock data
    await page.route('**/api/users', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: 1, name: 'John Doe' },
          { id: 2, name: 'Jane Smith' }
        ])
      });
    });
    
    // Navigate to page that calls the API
    // The API response will be mocked
  });

  test('modify request headers', async ({ page }) => {
    await page.route('**/*', route => {
      const headers = {
        ...route.request().headers(),
        'X-Custom-Header': 'custom-value'
      };
      
      route.continue({ headers });
    });
    
    await page.goto('https://www.example.com');
  });

  test('modify response', async ({ page }) => {
    await page.route('**/api/data', async route => {
      // Fetch original response
      const response = await route.fetch();
      const body = await response.json();
      
      // Modify response
      body.modified = true;
      
      // Fulfill with modified response
      route.fulfill({
        response,
        body: JSON.stringify(body)
      });
    });
  });

  test('simulate network errors', async ({ page }) => {
    // Simulate failed network request
    await page.route('**/api/endpoint', route => {
      route.abort('failed');
    });
    
    // Page will handle the failed request
  });

  test('delay network responses', async ({ page }) => {
    await page.route('**/*', async route => {
      // Add delay before continuing request
      await new Promise(resolve => setTimeout(resolve, 1000));
      await route.continue();
    });
    
    await page.goto('https://www.example.com');
  });

  test('intercept POST requests', async ({ page }) => {
    let postData: any = null;
    
    page.on('request', request => {
      if (request.method() === 'POST') {
        postData = request.postDataJSON();
        console.log('POST data:', postData);
      }
    });
    
    // Trigger a POST request on the page
  });

  test('redirect requests', async ({ page }) => {
    // Redirect all requests from one domain to another
    await page.route('**/old-api/**', route => {
      const url = route.request().url().replace('old-api', 'new-api');
      route.continue({ url });
    });
  });

  test('handle specific status codes', async ({ page }) => {
    page.on('response', response => {
      if (response.status() === 404) {
        console.log('404 Error:', response.url());
      }
      if (response.status() >= 500) {
        console.log('Server Error:', response.url(), response.status());
      }
    });
    
    await page.goto('https://www.example.com');
  });

  test('wait for network idle', async ({ page }) => {
    await page.goto('https://playwright.dev', {
      waitUntil: 'networkidle'
    });
    
    // Page has finished loading and network is idle
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('mock GraphQL request', async ({ page }) => {
    await page.route('**/graphql', route => {
      const request = route.request();
      const postData = request.postDataJSON();
      
      // Mock different responses based on GraphQL query
      if (postData.query.includes('getUser')) {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            data: {
              user: { id: 1, name: 'Test User' }
            }
          })
        });
      } else {
        route.continue();
      }
    });
  });

  test('HAR file recording', async ({ page }) => {
    // Start recording network traffic
    await page.routeFromHAR('./test-results/network.har', {
      url: '**/api/**',
      update: true // Update HAR file with new requests
    });
    
    await page.goto('https://www.example.com');
  });

  test('replay from HAR file', async ({ page }) => {
    // Replay network requests from HAR file
    await page.routeFromHAR('./test-results/network.har', {
      url: '**/api/**'
    });
    
    await page.goto('https://www.example.com');
    // API requests will be served from HAR file
  });

  test('monitor WebSocket connections', async ({ page }) => {
    page.on('websocket', ws => {
      console.log('WebSocket opened:', ws.url());
      
      ws.on('framesent', frame => console.log('Frame sent:', frame.payload));
      ws.on('framereceived', frame => console.log('Frame received:', frame.payload));
      ws.on('close', () => console.log('WebSocket closed'));
    });
    
    await page.goto('https://www.example.com');
  });

  test('check request timing', async ({ page }) => {
    const responsePromise = page.waitForResponse('https://www.example.com/**');
    
    const startTime = Date.now();
    await page.goto('https://www.example.com');
    const endTime = Date.now();
    
    const response = await responsePromise;
    const timing = response.request().timing();
    
    console.log('Total time:', endTime - startTime, 'ms');
    console.log('Request timing:', timing);
  });

  test('modify request method', async ({ page }) => {
    await page.route('**/api/endpoint', route => {
      // Change GET to POST
      route.continue({
        method: 'POST',
        postData: JSON.stringify({ test: true })
      });
    });
  });

  test('conditional routing', async ({ page }) => {
    await page.route('**/*', route => {
      const url = route.request().url();
      
      if (url.includes('ads')) {
        // Block ads
        route.abort();
      } else if (url.includes('analytics')) {
        // Block analytics
        route.abort();
      } else {
        // Allow everything else
        route.continue();
      }
    });
    
    await page.goto('https://www.example.com');
  });
});
