import { User } from "../../../domain/models/user";

export interface CheckoutFlowInterface {
  cancelOrder(user: User): Promise<void>;
  placeOrder(user: User): Promise<void>;

  /**
   * Removes an item from cart, asserts that the cart is empty, and checks that
   * the "Add to cart" button for the first item on the inventory page is visible.
   */
  removeFirstItemFromCart(): Promise<void>;
}
