import { ItemDetails } from "../../../domain/models/item-details";

export interface CartFlowInterface {
  /**
   * Adds the first item from the inventory page to the shopping cart and verifies
   * that the item's price and quantity are correct.
   */
  addFirstItemToCart(): Promise<ItemDetails>;
  assertCartIsEmpty(): Promise<void>;
  getCartContents(): Promise<ItemDetails>;

  /**
   * Removes an item from cart, asserts that the cart is empty, and checks that
   * the "Add to cart" button for the first item on the inventory page is visible.
   */
  removeFirstItemFromCart(): Promise<void>;
  validateCartContents(expectedContents: ItemDetails): Promise<void>;
}
