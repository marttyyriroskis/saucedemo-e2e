import { standardCredentials } from "../domain/test-objects/test-login";
import { standardUser } from "../domain/test-objects/test-user";
import { fixtures as test } from "../fixtures/fixtures";

test("User can place order", async ({
  checkoutPage,
  inventoryPage,
  loginPage,
}) => {
  await loginPage.login(standardCredentials);
  await inventoryPage.addFirstItemToCart();
  await checkoutPage.placeOrder(standardUser);
});
