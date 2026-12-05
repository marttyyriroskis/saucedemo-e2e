import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login/login-page";
import { PageFixtures } from "./types";

export const fixtures = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

fixtures.beforeEach(async ({ page }) => {
  await page.goto("/");
});
