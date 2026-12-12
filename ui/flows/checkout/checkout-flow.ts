import { Page } from "@playwright/test";
import { CheckoutFlowInterface } from "./checkout-flow.interface";
import { CartPage } from "../../pages/cart-page";
import { User } from "../../../domain/models/user";
import { CheckoutPage } from "../../pages/checkout-page";
import { OrderReceipt } from "../../../domain/models/order-receipt";

export class CheckoutFlow implements CheckoutFlowInterface {
  private readonly cartPage: CartPage;
  private readonly checkoutPage: CheckoutPage;

  constructor(private readonly page: Page) {
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }

  async cancelOrder(user: User): Promise<void> {
    await this.cartPage.proceedToCheckout();
    await this.checkoutPage.fillCheckoutInformation(user);
    await this.checkoutPage.cancelOrder();
  }

  async placeOrder(user: User): Promise<OrderReceipt> {
    await this.cartPage.proceedToCheckout();
    await this.checkoutPage.fillCheckoutInformation(user);

    return this.checkoutPage.placeOrderAndDownloadReceipt();
  }

  async removeFirstItemFromCart(): Promise<void> {
    await this.cartPage.removeFirstItemFromCart();
  }
}
