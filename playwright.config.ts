import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

const baseURL = new URL(process.env.BASE_PATH || '/', 'http://127.0.0.1:4322');
if (!baseURL.pathname.endsWith('/')) baseURL.pathname += '/';

export default defineConfig({
  workers: 3,
  testDir: './tests/e2e',
  use: {
    baseURL: baseURL.href,
    channel:
      process.env.PLAYWRIGHT_CHANNEL ??
      (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined),
  },
  webServer: {
    command: 'pnpm preview --host 127.0.0.1 --port 4322',
    url: baseURL.href,
  },
});
