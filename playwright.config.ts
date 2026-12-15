import { defineConfig, devices } from '@playwright/test';

// Runs against a production build served by `vite preview`. Set PW_CHROME=/path/to/chrome to use a
// system Chrome when Playwright's own browsers cannot be downloaded. BASE_URL tests a deployed preview.
const chrome = process.env.PW_CHROME ? { launchOptions: { executablePath: process.env.PW_CHROME } } : {};
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: { baseURL: process.env.BASE_URL || 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  webServer: process.env.BASE_URL ? undefined : { command: 'npm run preview -- --port 4173 --strictPort', url: 'http://127.0.0.1:4173', reuseExistingServer: true, timeout: 60_000 },
  projects: [
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'], ...chrome } },
    { name: 'chromium-mobile', use: { ...devices['Pixel 7'], ...chrome } },
    ...(process.env.PW_ALL_BROWSERS ? [
      { name: 'webkit-iphone', use: { ...devices['iPhone 14'] } },
      { name: 'firefox-desktop', use: { ...devices['Desktop Firefox'] } },
    ] : []),
  ],
});
