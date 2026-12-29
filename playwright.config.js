// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'node:cluster';

// this is nothing but javascript object which is used to configure the playwright test runner.
const config = ({
  // Specify the directory where the test files are located.
  testDir: './tests',
  retries: 2,
  // Explicitly Set the maximum time one test can run for.
  timeout: 40 * 1000,

  expect: {
    // Maximum time expect() should wait for the condition to be met. 
    // expect is specifically for assertions, so this timeout is for the expect() function to wait for the condition to be met.
    timeout: 5000
  },
  
  // Report test results in a human-readable format, which is useful for debugging and understanding test outcomes.
  reporter: 'html',

  // use the built-in test runner to run tests in parallel, 
  // which can significantly speed up the test execution time.
  use: {
    baseURL: 'https://eventhub.rahulshettyacademy.com',
    // specify the browser to use for the tests.
    browserName: 'chromium',
    headless: true,
  }

});

// Export the configuration object so that Playwright can use it when running tests accross test files.
module.exports = config;
