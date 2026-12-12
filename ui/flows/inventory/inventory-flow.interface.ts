export interface InventoryFlowInterface {
  /**
   * Adds the first item from the inventory page to the shopping cart and verifies
   * that the item's price and quantity are correct.
   */
  addFirstItemToCart(): Promise<void>;
  getCartContents(): Promise<string>;
}
