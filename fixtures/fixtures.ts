import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login/login-page";
import { PageFixtures } from "./types";
import { InventoryPage } from "../pages/inventory/inventory-page";

export const fixtures = base.extend<PageFixtures>({
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

fixtures.beforeEach(async ({ page }) => {
  await page.goto("/");
});

fixtures.afterEach(async ({ page }) => {
  const menuButton = page.locator("#react-burger-menu-btn");
  if (await menuButton.isVisible()) {
    await menuButton.click();
    await page.getByTestId("reset-sidebar-link").click();
  }
});
