import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  workers: 5,
  //globalSetup: './setup/auth.setup.ts',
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
  }
});