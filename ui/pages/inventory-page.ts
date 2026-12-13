import { Page } from "@playwright/test";
import { Links } from "../components/links";
import { Button, Label, Link } from "../../domain/enums/enums";
import { Buttons } from "../components/buttons";
import { ItemDetails } from "../../domain/models/item-details";
import { Labels } from "../components/labels";

export class InventoryPage {
  private readonly buttons: Buttons;
  private readonly labels: Labels;
  private readonly links: Links;

  constructor(private readonly page: Page) {
    this.buttons = new Buttons(this.page);
    this.labels = new Labels(this.page);
    this.links = new Links(this.page);
  }

  async addFirstItemToCart(): Promise<void> {
    await this.buttons.click(Button.ADD_TO_CART);
    await this.links.click(Link.SHOPPING_CART);
  }

  async getItemDetails(): Promise<ItemDetails> {
    const itemDetails: ItemDetails = {
      name: await this.labels.getTextContent(Label.ITEM_NAME),
      price: await this.labels.getTextContent(Label.ITEM_PRICE),
      quantity: "1", // Assuming the quantity is always 1 when adding the first item to the cart
    };

    return itemDetails;
  }

  async navigateToFirstItem(): Promise<void> {
    await this.links.click(Link.FIRST_ITEM);
  }
}
