import { defineConfig } from "@playwright/test";
import { browserOptions } from "./tests/browser";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 40000,
  expect: { timeout: 7000 },
  reporter: "list",
  use: {
    baseURL: process.env.TEST_BASE_URL ?? "http://localhost:3000",
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
    launchOptions: await browserOptions(),
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run dev -- --host 0.0.0.0",
    url: "http://localhost:3000",
    reuseExistingServer: true,
  },
});
