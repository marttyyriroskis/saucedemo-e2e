import { expect, Locator, Page } from "@playwright/test";
import { InventoryFlowInterface } from "./inventory-flow.interface";
import { CartPage } from "../../pages/cart-page";
import { Links } from "../../components/links";

export class InventoryFlow implements InventoryFlowInterface {
  private readonly cartPage: CartPage;
  private readonly links: Links;

  private readonly addToCartButton: Locator;
  private readonly backToProductsButton: Locator;
  private readonly firstItemLink: Locator;
  private readonly itemPrice: Locator;

  constructor(private readonly page: Page) {
    this.cartPage = new CartPage(this.page);
    this.links = new Links(this.page);

    this.addToCartButton = this.page.getByTestId("add-to-cart");
    this.backToProductsButton = this.page.getByTestId("back-to-products");
    this.firstItemLink = this.page.getByTestId(/^item-\d+-title-link$/).first();
    this.itemPrice = this.page.getByTestId("inventory-item-price");
  }

  async addFirstItemToCart(): Promise<void> {
    await this.firstItemLink.click();
    await expect(this.backToProductsButton).toBeVisible();

    // TODO: Fetch item name
    const price = await this.itemPrice.textContent();

    await this.addToCartButton.click();
    await this.links.navigateToShoppingCart();

    await this.cartPage.validateCartContents(price);
  }

  async getCartContents(): Promise<string> {
    return this.cartPage.getCartContents();
  }
}
