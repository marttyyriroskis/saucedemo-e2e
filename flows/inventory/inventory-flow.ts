import { expect, Locator, Page } from "@playwright/test";
import { InventoryFlowInterface } from "./inventory-flow.interface";
import { CheckoutPage } from "../../pages/checkout/checkout-page";

export class InventoryFlow implements InventoryFlowInterface {
  private readonly checkoutPage: CheckoutPage;

  private readonly addToCartButton: Locator;
  private readonly backToProductsButton: Locator;
  private readonly firstItemLink: Locator;
  private readonly itemPrice: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(private readonly page: Page) {
    this.checkoutPage = new CheckoutPage(this.page);

    this.addToCartButton = this.page.getByTestId("add-to-cart");
    this.backToProductsButton = this.page.getByTestId("back-to-products");
    this.firstItemLink = this.page.getByTestId(/^item-\d+-title-link$/).first();
    this.itemPrice = this.page.getByTestId("inventory-item-price");
    this.shoppingCartLink = this.page.getByTestId("shopping-cart-link");
  }

  async addFirstItemToCart(): Promise<void> {
    await this.firstItemLink.click();
    await expect(this.backToProductsButton).toBeVisible();

    // TODO: Fetch item name
    const price = await this.itemPrice.textContent();

    await this.addToCartButton.click();
    await this.shoppingCartLink.click();

    await this.checkoutPage.validateCartContents(price);
  }
}
