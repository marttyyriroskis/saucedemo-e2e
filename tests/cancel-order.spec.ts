import { standardCredentials } from "../domain/test-objects/test-login";
import { standardUser } from "../domain/test-objects/test-user";
import { fixtures as test } from "../fixtures/fixtures";

test("User can cancel order", async ({
  checkoutFlow,
  inventoryFlow,
  loginFlow,
}) => {
  await loginFlow.login(standardCredentials);
  await inventoryFlow.addFirstItemToCart();
  await checkoutFlow.cancelOrder(standardUser);
});
