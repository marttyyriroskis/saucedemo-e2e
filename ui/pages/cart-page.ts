import { expect, Locator, Page } from "@playwright/test";
import { Buttons } from "../components/buttons";
import { Button } from "../../domain/enums/enums";

export class CartPage {
  private readonly buttons: Buttons;

  private readonly itemPrice: Locator;
  private readonly itemQuantity: Locator;

  constructor(private readonly page: Page) {
    this.buttons = new Buttons(this.page);

    this.itemPrice = this.page.getByTestId("inventory-item-price");
    this.itemQuantity = this.page.getByTestId("item-quantity");
  }

  async assertCartIsEmpty(): Promise<void> {
    await expect(this.itemPrice).not.toBeVisible();
    await expect(this.itemQuantity).not.toBeVisible();
  }

  async getCartContents(): Promise<string | null> {
    // TODO: Fetch item name
    const price = await this.itemPrice.textContent();

    return price;
  }

  async proceedToCheckout(): Promise<void> {
    await this.buttons.click(Button.CHECKOUT);
  }

  async removeFirstItemFromCart(): Promise<void> {
    await this.buttons.click(Button.REMOVE_ITEM);
    await this.assertCartIsEmpty();

    await this.buttons.click(Button.CONTINUE_SHOPPING);

    expect(this.buttons.isVisible(Button.ADD_TO_CART)).toBeTruthy();
  }

  async validateCartContents(expectedPrice: string | null): Promise<void> {
    // TODO: Assert item name remains the same
    const price = await this.itemPrice.first().textContent();
    const normalizedExpectedPrice = expectedPrice
      ?.replace("Item total:", "")
      .trim();

    expect(price).toEqual(normalizedExpectedPrice);

    const quantity = await this.itemQuantity.textContent();
    expect(quantity).toEqual("1");
  }
}
