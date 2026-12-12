import { Page } from "@playwright/test";
import { CartFlowInterface } from "./cart-flow.interface";
import { CartPage } from "../../pages/cart-page";
import { InventoryPage } from "../../pages/inventory-page";

export class CartFlow implements CartFlowInterface {
  private readonly cartPage: CartPage;
  private readonly inventoryPage: InventoryPage;

  constructor(private readonly page: Page) {
    this.cartPage = new CartPage(this.page);
    this.inventoryPage = new InventoryPage(this.page);
  }

  async addFirstItemToCart(): Promise<string> {
    await this.inventoryPage.navigateToFirstItem();

    const inventoryItemPrice = await this.inventoryPage.getItemDetails();

    await this.inventoryPage.addFirstItemToCart();

    return inventoryItemPrice;
  }

  async getCartContents(): Promise<string> {
    return this.cartPage.getCartContents();
  }

  async removeFirstItemFromCart(): Promise<void> {
    await this.cartPage.removeFirstItemFromCart();
  }
}
