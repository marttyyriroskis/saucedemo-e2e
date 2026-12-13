import { Page } from "@playwright/test";
import { CartFlowInterface } from "./cart-flow.interface";
import { CartPage } from "../../pages/cart-page";
import { InventoryPage } from "../../pages/inventory-page";
import { ItemDetails } from "../../../domain/models/item-details";

export class CartFlow implements CartFlowInterface {
  private readonly cartPage: CartPage;
  private readonly inventoryPage: InventoryPage;

  constructor(private readonly page: Page) {
    this.cartPage = new CartPage(this.page);
    this.inventoryPage = new InventoryPage(this.page);
  }

  async addFirstItemToCart(): Promise<ItemDetails> {
    await this.inventoryPage.navigateToFirstItem();

    const itemDetails = await this.inventoryPage.getItemDetails();

    await this.inventoryPage.addFirstItemToCart();

    return itemDetails;
  }

  async assertCartIsEmpty(): Promise<void> {
    await this.cartPage.assertCartIsEmpty();
  }

  async getCartContents(): Promise<ItemDetails> {
    return this.cartPage.getCartContents();
  }

  async removeFirstItemFromCart(): Promise<void> {
    await this.cartPage.removeFirstItemFromCart();
  }

  async validateCartContents(expectedContents: ItemDetails): Promise<void> {
    await this.cartPage.validateCartContents(expectedContents);
  }
}
