// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker, workers } from 'node:cluster';

// this is nothing but javascript object which is used to configure the playwright test runner.
const config = ({
  // Specify the directory where the test files are located.
  testDir: './tests',
  retries: 1, // retries every failed test once more
  // workers: 3, // by default 5 workers run parallelly accross 5 files, and in the same file the individual tests can run sequentially.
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
  projects: [
    {
      name: "safari",
      use: {
        baseURL: 'https://eventhub.rahulshettyacademy.com',
        // specify the browser to use for the tests.
        browserName: 'webkit',
        headless: true,
        // Capture screenshot after each test failure.
        screenshot: 'only-on-failure',
        //screenshot: 'off',

        // video: 'retain-on-failure', // it will take video only on failure not for the passed tests.
        trace: 'off',
        // viewport: {width:720, height:720}, // put the viewport for the mobile size/screen testing 
        // ...devices['iPhone 11'], // Handling mobile devices directly with playwright 
        // if ssl certificate not available -> Advanced and continue with site
        // ignoreHttpsErrors: true, // ignores the ssl certificate absent error ex: this site is not safe if you want to continue.
        // permissions: ['geolocation'], // browser will allow permission for locations which comes when popup for location
      }
    },
    {
      name:"chrome",
      use: {
        baseURL: 'https://eventhub.rahulshettyacademy.com',
        // specify the browser to use for the tests.
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        trace: 'off'
      }
    }

  ]

});

// Export the configuration object so that Playwright can use it when running tests accross test files.
module.exports = config;
