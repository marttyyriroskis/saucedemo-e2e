import { standardCredentials } from "../domain/test-objects/test-login";
import { fixtures as test } from "../fixtures/fixtures";

test("User can add item to cart", async ({ inventoryPage, loginPage }) => {
  await loginPage.login(standardCredentials);
  await inventoryPage.addFirstItemToCart();
});
