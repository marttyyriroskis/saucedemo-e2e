import { standardCredentials } from "../domain/test-objects/test-login";
import { fixtures as test } from "../fixtures/fixtures";

test("User can remove an item from cart", async ({
  checkoutFlow,
  inventoryFlow,
  loginFlow,
}) => {
  await loginFlow.login(standardCredentials);
  await inventoryFlow.addFirstItemToCart();
  await checkoutFlow.removeFirstItemFromCart();
});
