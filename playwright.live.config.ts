import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.LIVE_BASE_URL;
if (!baseURL) throw new Error("LIVE_BASE_URL must point to the deployed preview.");

export default defineConfig({
  testDir: "./e2e",
  testMatch: "live.spec.ts",
  reporter: "list",
  use: { baseURL, ...devices["Desktop Chrome"] },
  projects: [{ name: "live-preview", use: { ...devices["Desktop Chrome"] } }],
});
