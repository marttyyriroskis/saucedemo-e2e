import { expect } from "@playwright/test";
import { standardCredentials } from "../domain/test-objects/test-login";
import { fixtures as test } from "../fixtures/fixtures";

test("User can add item to cart", async ({ cartFlow, loginFlow }) => {
  await loginFlow.login(standardCredentials);

  const itemDetails = await cartFlow.addFirstItemToCart();

  await cartFlow.getCartContents().then((currentItemDetails) => {
    expect(currentItemDetails).toEqual(itemDetails);
  });
});
