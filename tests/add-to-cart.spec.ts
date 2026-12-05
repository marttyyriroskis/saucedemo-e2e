import { fixtures as test } from "../fixtures/fixtures";

test("User can add item to cart", async ({ loginPage, inventoryPage }) => {
  await loginPage.login();
  await inventoryPage.addFirstItemToCart();
});
