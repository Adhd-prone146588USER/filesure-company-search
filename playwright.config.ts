import { defineConfig, devices } from "@playwright/test";

// Set CHROME_PATH to use a browser you already have instead of Playwright's.
const executablePath = process.env.CHROME_PATH;
export default defineConfig({
  testDir: "e2e",
  webServer: { command: "npm run build && npm start", url: "http://localhost:3000", reuseExistingServer: true, timeout: 120_000 },
  use: { baseURL: "http://localhost:3000", launchOptions: executablePath ? { executablePath } : {} },
  projects: [
    { name: "laptop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
});
