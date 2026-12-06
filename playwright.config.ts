import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '*.spec.ts',
  use: {
    baseURL: 'http://127.0.0.1:4173/vascular-r1/',
    channel: 'chromium',
    launchOptions: { executablePath: process.env.VASCULAR_CHROMIUM },
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'Chrome escritorio', use: { ...devices['Desktop Chrome'] } },
    { name: 'Chrome móvil', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run build -- --base ./ --outDir .pages-preview/vascular-r1 && npm run preview -- --base ./ --outDir .pages-preview --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173/vascular-r1/',
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
