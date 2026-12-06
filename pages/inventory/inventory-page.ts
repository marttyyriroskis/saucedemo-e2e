import { expect, Locator, Page } from "@playwright/test";
import { InventoryPageInterface } from "./inventory-page.interface";

export class InventoryPage implements InventoryPageInterface {
  private readonly addToCartButton: Locator;
  private readonly backToProductsButton: Locator;
  private readonly firstItemLink: Locator;
  private readonly itemPrice: Locator;
  private readonly itemQuantity: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(private readonly page: Page) {
    this.addToCartButton = this.page.getByTestId("add-to-cart");
    this.backToProductsButton = this.page.getByTestId("back-to-products");
    this.firstItemLink = this.page.getByTestId(/^item-\d+-title-link$/).first();
    this.itemPrice = this.page.getByTestId("inventory-item-price");
    this.itemQuantity = this.page.getByTestId("item-quantity");
    this.shoppingCartLink = this.page.getByTestId("shopping-cart-link");
  }

  async addFirstItemToCart(): Promise<void> {
    await this.firstItemLink.click();
    await expect(this.backToProductsButton).toBeVisible();

    const originalPrice = await this.itemPrice.textContent();

    await this.addToCartButton.click();
    await this.shoppingCartLink.click();

    // TODO: Assert item name remains the same
    const checkoutPrice = await this.itemPrice.textContent();
    expect(originalPrice).toEqual(checkoutPrice);

    const quantity = await this.itemQuantity.textContent();
    expect(quantity).toEqual("1");
  }
}
