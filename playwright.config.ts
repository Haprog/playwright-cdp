import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  use: {
    baseURL: 'http://tauri.localhost',
    trace: 'on-first-retry',
    video: 'on-first-retry',
  },
  globalSetup: require.resolve('./global-setup'),
});
