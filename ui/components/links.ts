import { expect, Locator, Page } from "@playwright/test";
import { Button, Link } from "../../domain/enums/enums";
import { Buttons } from "./buttons";

export class Links {
  private readonly buttons: Buttons;
  private readonly cartList: Locator;
  private readonly firstItemLink: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(private readonly page: Page) {
    this.buttons = new Buttons(this.page);
    this.cartList = this.page.getByTestId("cart-list");
    this.firstItemLink = this.page.getByTestId(/^item-\d+-title-link$/).first();
    this.shoppingCartLink = this.page.getByTestId("shopping-cart-link");
  }

  async click(link: Link): Promise<void> {
    switch (link) {
      case Link.FIRST_ITEM:
        await this.firstItemLink.click();
        await this.buttons.expectIsVisible(Button.ADD_TO_CART);

        break;
      case Link.SHOPPING_CART:
        await Promise.all([
          expect(this.cartList).toBeVisible(),
          this.shoppingCartLink.click(),
        ]);

        break;
      default:
        throw new Error(`Unknown link: ${link}`);
    }
  }
}
