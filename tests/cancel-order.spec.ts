import { expect } from "@playwright/test";
import { standardCredentials } from "../domain/test-objects/test-login";
import { standardUser } from "../domain/test-objects/test-user";
import { fixtures as test } from "../fixtures/fixtures";

test("User can cancel order", async ({ cartFlow, checkoutFlow, loginFlow }) => {
  await loginFlow.login(standardCredentials);
  await cartFlow.addFirstItemToCart();

  const cartContents = await cartFlow.getCartContents();

  await checkoutFlow.cancelOrder(standardUser);

  await cartFlow.getCartContents().then((currentCartContents) => {
    expect(currentCartContents).toEqual(cartContents);
  });
});
