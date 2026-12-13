import { standardCredentials } from "../domain/test-objects/test-login";
import { fixtures as test } from "../fixtures/fixtures";

test("User can remove an item from cart", async ({ cartFlow, loginFlow }) => {
  await loginFlow.login(standardCredentials);
  await cartFlow.addFirstItemToCart();
  await cartFlow.removeFirstItemFromCart();
  await cartFlow.assertCartIsEmpty();
});
