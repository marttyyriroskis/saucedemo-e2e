import { ItemDetails } from "../../../domain/models/item-details";

export interface CartFlowInterface {
  addFirstItemToCart(): Promise<ItemDetails>;
  assertCartIsEmpty(): Promise<void>;
  getCartContents(): Promise<ItemDetails>;
  removeFirstItemFromCart(): Promise<void>;
  validateCartContents(expectedContents: ItemDetails): Promise<void>;
}
