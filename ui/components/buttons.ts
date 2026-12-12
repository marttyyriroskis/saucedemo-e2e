import { expect, Locator, Page } from "@playwright/test";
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
  private readonly loginButton: Locator;
  private readonly removeItemButton: Locator;

  constructor(private readonly page: Page) {
    this.addToCartButton = this.page.getByTestId(/^add-to-cart-/).first();
    this.backToProductsButton = this.page.getByTestId("back-to-products");
    this.cancelButton = this.page.getByTestId("cancel");
    this.checkoutButton = this.page.getByTestId("checkout");
    this.continueButton = this.page.getByTestId("continue");
    this.continueShoppingButton = this.page.getByTestId("continue-shopping");
    this.finishButton = this.page.getByTestId("finish");
    this.generatePdfOrderButton = this.page.getByTestId("generate-pdf-order");
    this.loginButton = this.page.getByTestId("login-button");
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
      case Button.LOGIN:
        await this.loginButton.click();
        break;
    }
  }

  async assertIsVisible(button: Button): Promise<boolean> {
    switch (button) {
      case Button.ADD_TO_CART:
        await expect(this.addToCartButton).toBeVisible();
        return true;
      case Button.BACK_TO_PRODUCTS:
        await expect(this.backToProductsButton).toBeVisible();
        return true;
      case Button.CANCEL:
        await expect(this.cancelButton).toBeVisible();
        return true;
      case Button.CHECKOUT:
        await expect(this.checkoutButton).toBeVisible();
        return true;
      case Button.CONTINUE:
        await expect(this.continueButton).toBeVisible();
        return true;
      case Button.CONTINUE_SHOPPING:
        await expect(this.continueShoppingButton).toBeVisible();
        return true;
      case Button.FINISH:
        await expect(this.finishButton).toBeVisible();
        return true;
      case Button.GENERATE_PDF_ORDER:
        await expect(this.generatePdfOrderButton).toBeVisible();
        return true;
      case Button.REMOVE_ITEM:
        await expect(this.removeItemButton).toBeVisible();
        return true;
      case Button.LOGIN:
        await expect(this.loginButton).toBeVisible();
        return true;
    }
  }
}
