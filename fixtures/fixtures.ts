import { test as base, expect } from "@playwright/test";
import { FlowFixtures } from "./types";
import { CheckoutFlow } from "../ui/flows/checkout/checkout-flow";
import { LoginFlow } from "../ui/flows/login/login-flow";
import { InventoryFlow } from "../ui/flows/inventory/inventory-flow";

export const fixtures = base.extend<FlowFixtures>({
  checkoutFlow: async ({ page }, use) => {
    await use(new CheckoutFlow(page));
  },
  inventoryFlow: async ({ page }, use) => {
    await use(new InventoryFlow(page));
  },
  loginFlow: async ({ page }, use) => {
    await use(new LoginFlow(page));
  },
});

fixtures.beforeEach(async ({ page }) => {
  await Promise.all([expect(page).toHaveURL(/saucedemo.com/), page.goto("")]);
});

fixtures.afterEach(async ({ page }) => {
  const menuButton = page.locator("#react-burger-menu-btn");

  if (await menuButton.isVisible()) {
    await menuButton.click();
    await page.getByTestId("reset-sidebar-link").click();
  }
});
