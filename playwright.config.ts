import { chromium, defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  /* Run tests in files in parallel */
  fullyParallel: false,
  workers: 4,
  /* Report file type */
  reporter: [
    ['html', { open: 'on-failure' }]
  ],
  use: {
    browserName: 'chromium',
    headless: false,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  /*projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
      }
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        ignoreHTTPSErrors: true
      }
    }
  ]*/
});
