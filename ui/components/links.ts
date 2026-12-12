import { expect, Locator, Page } from "@playwright/test";

export class Links {
  private readonly cartList: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(private readonly page: Page) {
    this.cartList = this.page.getByTestId("cart-list");
    this.shoppingCartLink = this.page.getByTestId("shopping-cart-link");
  }

  async navigateToShoppingCart(): Promise<void> {
    await Promise.all([
      expect(this.cartList).toBeVisible(),
      this.shoppingCartLink.click(),
    ]);
  }
}
