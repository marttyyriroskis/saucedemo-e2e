import { test as base } from "@playwright/test";
import { LoginFlow } from "../flows/login/login-flow";
import { FlowFixtures } from "./types";
import { InventoryFlow } from "../flows/inventory/inventory-flow";
import { CheckoutFlow } from "../flows/checkout/checkout-flow";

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
  await page.goto("");
});

fixtures.afterEach(async ({ page }) => {
  const menuButton = page.locator("#react-burger-menu-btn");

  if (await menuButton.isVisible()) {
    await menuButton.click();
    await page.getByTestId("reset-sidebar-link").click();
  }
});
