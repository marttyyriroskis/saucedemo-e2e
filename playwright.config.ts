import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "https://www.saucedemo.com",
    headless: true,
    testIdAttribute: "data-test",
    trace: "retain-on-failure",
  },

  projects: [
    {
      name: "main",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
