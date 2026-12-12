import { expect, Locator, Page } from "@playwright/test";

export class CartPage {
  private readonly itemPrice: Locator;
  private readonly itemQuantity: Locator;

  constructor(private readonly page: Page) {
    this.itemPrice = this.page.getByTestId("inventory-item-price");
    this.itemQuantity = this.page.getByTestId("item-quantity");
  }

  async assertCartIsEmpty(): Promise<void> {
    await expect(this.itemPrice).not.toBeVisible();
    await expect(this.itemQuantity).not.toBeVisible();
  }

  async validateCartContents(expectedPrice: string | null): Promise<void> {
    // TODO: Assert item name remains the same
    const price = await this.itemPrice.textContent();
    const normalizedExpectedPrice = expectedPrice
      ?.replace("Item total:", "")
      .trim();

    expect(price).toEqual(normalizedExpectedPrice);

    const quantity = await this.itemQuantity.textContent();
    expect(quantity).toEqual("1");
  }
}
