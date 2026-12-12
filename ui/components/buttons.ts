import { Locator, Page } from "@playwright/test";
import { Button } from "../../domain/enums/enums";

export class Buttons {
  private readonly addToCartButton: Locator;
  private readonly backToProductsButton: Locator;
  private readonly cancelButton: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueButton: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly finishButton: Locator;
  private readonly generatePdfOrderButton: Locator;
  private readonly removeItemButton: Locator;

  constructor(private readonly page: Page) {
    this.addToCartButton = this.page.getByTestId("add-to-cart");
    this.backToProductsButton = this.page.getByTestId("back-to-products");
    this.cancelButton = this.page.getByTestId("cancel");
    this.checkoutButton = this.page.getByTestId("checkout");
    this.continueButton = this.page.getByTestId("continue");
    this.continueShoppingButton = this.page.getByTestId("continue-shopping");
    this.finishButton = this.page.getByTestId("finish");
    this.generatePdfOrderButton = this.page.getByTestId("generate-pdf-order");
    this.removeItemButton = this.page.getByTestId(/^remove-/);
  }

  async click(button: Button): Promise<void> {
    switch (button) {
      case Button.ADD_TO_CART:
        await this.addToCartButton.click();
        break;
      case Button.BACK_TO_PRODUCTS:
        await this.backToProductsButton.click();
        break;
      case Button.CANCEL:
        await this.cancelButton.click();
        break;
      case Button.CHECKOUT:
        await this.checkoutButton.click();
        break;
      case Button.CONTINUE:
        await this.continueButton.click();
        break;
      case Button.CONTINUE_SHOPPING:
        await this.continueShoppingButton.click();
        break;
      case Button.FINISH:
        await this.finishButton.click();
        break;
      case Button.GENERATE_PDF_ORDER:
        await this.generatePdfOrderButton.click();
        break;
      case Button.REMOVE_ITEM:
        await this.removeItemButton.click();
        break;
    }
  }

  async isVisible(button: Button): Promise<boolean> {
    switch (button) {
      case Button.ADD_TO_CART:
        return await this.addToCartButton.isVisible();
      case Button.BACK_TO_PRODUCTS:
        return await this.backToProductsButton.isVisible();
      case Button.CANCEL:
        return await this.cancelButton.isVisible();
      case Button.CHECKOUT:
        return await this.checkoutButton.isVisible();
      case Button.CONTINUE:
        return await this.continueButton.isVisible();
      case Button.CONTINUE_SHOPPING:
        return await this.continueShoppingButton.isVisible();
      case Button.FINISH:
        return await this.finishButton.isVisible();
      case Button.GENERATE_PDF_ORDER:
        return await this.generatePdfOrderButton.isVisible();
      case Button.REMOVE_ITEM:
        return await this.removeItemButton.isVisible();
    }
  }
}
