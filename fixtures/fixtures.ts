import { test as base, expect } from "@playwright/test";
import { FlowFixtures } from "./types";
import { CheckoutFlow } from "../ui/flows/checkout/checkout-flow";
import { LoginFlow } from "../ui/flows/login/login-flow";
import { CartFlow } from "../ui/flows/cart/cart-flow";

export const fixtures = base.extend<FlowFixtures>({
  page: async ({ page }, use, testInfo) => {
    const usernameInput = page.getByTestId("username");
    testInfo.setTimeout(Math.max(testInfo.timeout, 45_000));

    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        await page.goto("/", { waitUntil: "domcontentloaded", timeout: 10_000 });
        await expect(usernameInput).toBeVisible({ timeout: 5_000 });
        break;
      } catch (error) {
        if (attempt === 2) {
          throw error;
        }

        await testInfo.attach("first-navigation-attempt-error", {
          body:
            error instanceof Error ? error.stack ?? error.message : String(error),
          contentType: "text/plain",
        });
      }
    }

    await use(page);
  },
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

fixtures.afterEach(async ({ page }) => {
  const menuButton = page.locator("#react-burger-menu-btn");
  const resetSidebarLink = page.getByTestId("reset-sidebar-link");

  if (await menuButton.isVisible()) {
    await menuButton.click();
    await resetSidebarLink.click();
  }
});
