import { Locator, Page } from "@playwright/test";
import { Links } from "../components/links";
import { Button, Link } from "../../domain/enums/enums";
import { Buttons } from "../components/buttons";

export class InventoryPage {
  private readonly buttons: Buttons;
  private readonly links: Links;

  private readonly itemPrice: Locator;

  constructor(private readonly page: Page) {
    this.buttons = new Buttons(this.page);
    this.links = new Links(this.page);

    this.itemPrice = this.page.getByTestId("inventory-item-price");
  }

  async addFirstItemToCart(): Promise<void> {
    await this.buttons.click(Button.ADD_TO_CART);
    await this.links.click(Link.SHOPPING_CART);
  }

  async getItemDetails(): Promise<string> {
    // TODO: Fetch item name
    const price = await this.itemPrice.first().textContent();

    if (price === null) {
      throw new Error("Item price not found");
    }

    return price;
  }

  async navigateToFirstItem(): Promise<void> {
    await this.links.click(Link.FIRST_ITEM);
  }
}
