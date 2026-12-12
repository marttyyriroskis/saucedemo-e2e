import { expect, Locator, Page } from "@playwright/test";
import { Container } from "../../domain/enums/enums";

export class Containers {
  private readonly inventoryContainer: Locator;

  constructor(private readonly page: Page) {
    this.inventoryContainer = this.page.getByTestId("inventory-container");
  }

  async assertIsVisible(container: Container): Promise<void> {
    switch (container) {
      case Container.INVENTORY:
        await expect(this.inventoryContainer).toBeVisible();
        break;
      default:
        throw new Error(`Unknown container: ${container}`);
    }
  }
}
