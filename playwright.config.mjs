import { defineConfig } from '@playwright/test';
import { BASE } from './site.config.mjs';

export default defineConfig({
  testDir: 'tests/browser',
  use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  webServer: [
    { command: 'npx astro preview --ignore-lock --port 4321', url: `http://localhost:4321${BASE}/` },
    { command: 'npx astro preview --ignore-lock --port 4322', url: 'http://localhost:4322/base-check/', env: { PS_FIXTURE: '1' } },
  ],
});
