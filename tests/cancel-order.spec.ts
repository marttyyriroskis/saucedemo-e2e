import { expect } from "@playwright/test";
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

  const cartContents = await inventoryFlow.getCartContents();

  await checkoutFlow.cancelOrder(standardUser);

  await inventoryFlow.getCartContents().then((currentCartContents) => {
    expect(currentCartContents).toEqual(cartContents);
  });
});
