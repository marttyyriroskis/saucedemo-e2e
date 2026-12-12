import { Page } from "@playwright/test";
import { CheckoutFlowInterface } from "./checkout-flow.interface";
import { CartPage } from "../../pages/cart-page";
import { User } from "../../../domain/models/user";
import { CheckoutPage } from "../../pages/checkout-page";

export class CheckoutFlow implements CheckoutFlowInterface {
  private readonly cartPage: CartPage;
  private readonly checkoutPage: CheckoutPage;

  constructor(private readonly page: Page) {
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }

  async cancelOrder(user: User): Promise<void> {
    const subTotal = await this.cartPage.getCartContents();

    await this.cartPage.proceedToCheckout();
    await this.checkoutPage.fillCheckoutInformation(user);
    await this.checkoutPage.cancelOrder();
    await this.cartPage.validateCartContents(subTotal);
  }

  async placeOrder(user: User): Promise<void> {
    await this.cartPage.proceedToCheckout();
    await this.checkoutPage.fillCheckoutInformation(user);
    await this.checkoutPage.placeOrder(user);
  }

  async removeFirstItemFromCart(): Promise<void> {
    await this.cartPage.removeFirstItemFromCart();
  }
}
