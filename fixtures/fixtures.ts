import { test as base, expect } from "@playwright/test";
import { FlowFixtures } from "./types";
import { CheckoutFlow } from "../ui/flows/checkout/checkout-flow";
import { LoginFlow } from "../ui/flows/login/login-flow";
import { CartFlow } from "../ui/flows/cart/cart-flow";

export const fixtures = base.extend<FlowFixtures>({
  checkoutFlow: async ({ page }, use) => {
    await use(new CheckoutFlow(page));
  },
  cartFlow: async ({ page }, use) => {
    await use(new CartFlow(page));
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
  const resetSidebarLink = page.getByTestId("reset-sidebar-link");

  if (await menuButton.isVisible()) {
    await menuButton.click();
    await resetSidebarLink.click();
  }
});
