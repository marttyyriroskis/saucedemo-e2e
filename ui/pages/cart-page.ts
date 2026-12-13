import { expect, Page } from "@playwright/test";
import { Buttons } from "../components/buttons";
import { Button, Label } from "../../domain/enums/enums";
import { Labels } from "../components/labels";
import { ItemDetails } from "../../domain/models/item-details";

export class CartPage {
  private readonly buttons: Buttons;
  private readonly labels: Labels;

  constructor(private readonly page: Page) {
    this.buttons = new Buttons(this.page);
    this.labels = new Labels(this.page);
  }

  async assertCartIsEmpty(): Promise<void> {
    await this.labels.assertCartIsEmpty();
  }

  async getCartContents(): Promise<ItemDetails> {
    const cartContents: ItemDetails = {
      name: await this.labels.getTextContent(Label.ITEM_NAME),
      price: await this.labels.getTextContent(Label.ITEM_PRICE),
      quantity: await this.labels.getTextContent(Label.ITEM_QUANTITY),
    };

    return cartContents;
  }

  async proceedToCheckout(): Promise<void> {
    await this.buttons.click(Button.CHECKOUT);
  }

  async removeFirstItemFromCart(): Promise<void> {
    await this.buttons.click(Button.REMOVE_ITEM);
  }

  async validateCartContents(expectedContents: ItemDetails): Promise<void> {
    const actualContents = await this.getCartContents();

    expect(actualContents.name).toEqual(expectedContents.name);
    expect(actualContents.price).toEqual(expectedContents.price);
    expect(actualContents.quantity).toEqual(expectedContents.quantity);
  }
}
