import { expect } from "@playwright/test";
import { standardCredentials } from "../domain/test-objects/test-login";
import { standardUser } from "../domain/test-objects/test-user";
import { fixtures as test } from "../fixtures/fixtures";

test("User can place order", async ({
  checkoutFlow,
  inventoryFlow,
  loginFlow,
}) => {
  await loginFlow.login(standardCredentials);
  await inventoryFlow.addFirstItemToCart();

  const receipt = await checkoutFlow.placeOrder(standardUser);

  expect(receipt.text).toContain(standardUser.firstName);
  expect(receipt.text).toContain(standardUser.lastName);
  expect(receipt.text).toContain(standardUser.postalCode);
  expect(receipt.text).toContain(receipt.orderTotal.subtotal);
  expect(receipt.text).toContain(receipt.orderTotal.tax);
  expect(receipt.text).toContain(receipt.orderTotal.total);
});
