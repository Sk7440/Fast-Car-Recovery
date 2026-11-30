import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3100);

const viewport = (width: number, height: number, touch = false) => ({
  ...devices['Desktop Chrome'],
  viewport: { width, height },
  hasTouch: touch,
});

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'mobile-320', use: viewport(320, 640, true) },
    { name: 'mobile-390', use: viewport(390, 844, true) },
    { name: 'tablet-768', use: viewport(768, 1024, true) },
    { name: 'desktop-1024', use: viewport(1024, 768) },
    { name: 'desktop-1440', use: viewport(1440, 900) },
  ],
  // Tests run against the production build (`pnpm build` first).
  webServer: {
    command: `pnpm exec next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
