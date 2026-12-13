import { expect, Locator, Page } from "@playwright/test";
import { Label } from "../../domain/enums/enums";

export class Labels {
  private readonly inventoryItemName: Locator;
  private readonly inventoryItemPrice: Locator;
  private readonly itemQuantity: Locator;
  private readonly subTotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;

  constructor(private readonly page: Page) {
    this.inventoryItemName = this.page.getByTestId("inventory-item-name");
    this.inventoryItemPrice = this.page.getByTestId("inventory-item-price");
    this.itemQuantity = this.page.getByTestId("item-quantity");
    this.subTotalLabel = this.page.getByTestId("subtotal-label");
    this.taxLabel = this.page.getByTestId("tax-label");
    this.totalLabel = this.page.getByTestId("total-label");
  }

  async assertCartIsEmpty(): Promise<void> {
    await expect(this.inventoryItemName).not.toBeVisible();
    await expect(this.inventoryItemPrice).not.toBeVisible();
    await expect(this.itemQuantity).not.toBeVisible();
  }

  async getInnerText(label: Label): Promise<string> {
    const { locator } = this.getLabelDetails(label);
    return locator.innerText();
  }

  async getTextContent(label: Label): Promise<string> {
    const { locator, name } = this.getLabelDetails(label);
    const text = await locator.textContent();

    if (text === null) {
      throw new Error(`${name} label not found`);
    }

    return text;
  }

  private getLabelDetails(label: Label): { locator: Locator; name: string } {
    switch (label) {
      case Label.SUBTOTAL:
        return { locator: this.subTotalLabel, name: "Subtotal" };
      case Label.TAX:
        return { locator: this.taxLabel, name: "Tax" };
      case Label.TOTAL:
        return { locator: this.totalLabel, name: "Total" };
      case Label.ITEM_NAME:
        return { locator: this.inventoryItemName, name: "Item name" };
      case Label.ITEM_PRICE:
        return { locator: this.inventoryItemPrice, name: "Item price" };
      case Label.ITEM_QUANTITY:
        return { locator: this.itemQuantity, name: "Item quantity" };
      default:
        throw new Error(`Unknown label: ${label}`);
    }
  }
}
