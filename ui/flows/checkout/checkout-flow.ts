import { readFile } from "node:fs/promises";
import { expect, Locator, Page } from "@playwright/test";
import { PDFParse } from "pdf-parse";
import { CheckoutFlowInterface } from "./checkout-flow.interface";
import { CartPage } from "../../pages/checkout/cart-page";
import { OrderTotal } from "../../../domain/models/order-total";
import { User } from "../../../domain/models/user";
import { Links } from "../../components/links";

export class CheckoutFlow implements CheckoutFlowInterface {
  private readonly checkoutPage: CartPage;
  private readonly links: Links;

  private readonly addToCartButton: Locator;
  private readonly backToProductsButton: Locator;
  private readonly cancelButton: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueButton: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly finishButton: Locator;
  private readonly firstNameInput: Locator;
  private readonly generatePdfOrderButton: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly removeItemButton: Locator;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;

  constructor(private readonly page: Page) {
    this.checkoutPage = new CartPage(this.page);
    this.links = new Links(this.page);

    this.addToCartButton = this.page.getByTestId(/^add-to-cart-/).first();
    this.backToProductsButton = this.page.getByTestId("back-to-products");
    this.cancelButton = this.page.getByTestId("cancel");
    this.checkoutButton = this.page.getByTestId("checkout");
    this.continueButton = this.page.getByTestId("continue");
    this.continueShoppingButton = this.page.getByTestId("continue-shopping");
    this.finishButton = this.page.getByTestId("finish");
    this.firstNameInput = this.page.getByTestId("firstName");
    this.generatePdfOrderButton = this.page.getByTestId("generate-pdf-order");
    this.lastNameInput = this.page.getByTestId("lastName");
    this.postalCodeInput = this.page.getByTestId("postalCode");
    this.removeItemButton = this.page.getByTestId(/^remove-/);
    this.subtotalLabel = this.page.getByTestId("subtotal-label");
    this.taxLabel = this.page.getByTestId("tax-label");
    this.totalLabel = this.page.getByTestId("total-label");
  }

  async cancelOrder(user: User): Promise<void> {
    await this.proceedToCheckout(user);

    // TODO: Fetch item name
    const subTotal = await this.subtotalLabel.textContent();

    await this.cancelButton.click();

    await expect(this.removeItemButton).toBeVisible();

    await this.links.navigateToShoppingCart();
    await this.checkoutPage.validateCartContents(subTotal);
  }

  async placeOrder(user: User): Promise<void> {
    await this.proceedToCheckout(user);

    // TODO: Assert item name remains the same
    const orderTotal: OrderTotal = {
      subtotal: await this.getOrderAmount(this.subtotalLabel),
      tax: await this.getOrderAmount(this.taxLabel),
      total: await this.getOrderAmount(this.totalLabel),
    };

    await this.finishButton.click();

    await this.validateOrderReceipt(user, orderTotal);

    await this.backToProductsButton.click();
  }

  async removeFirstItemFromCart(): Promise<void> {
    await this.removeItemButton.click();
    await this.checkoutPage.assertCartIsEmpty();

    await this.continueShoppingButton.click();
    await expect(this.addToCartButton).toBeVisible();
  }

  /**
   * Extracts order amount as "$X.XX", matching the format of the Order Receipt
   * PDF.
   */
  private async getOrderAmount(locator: Locator): Promise<string> {
    const text = await locator.innerText();
    const amount = text.match(/\$\d+\.\d{2}/);

    if (!amount) {
      throw new Error(`Could not find an order amount in "${text}".`);
    }

    return amount[0];
  }

  private async proceedToCheckout(user: User): Promise<void> {
    await this.checkoutButton.click();

    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.postalCodeInput.fill(user.postalCode);

    await this.continueButton.click();
  }

  /**
   * Downloads the Order Receipt PDF and validates that the user's information and
   * order total remain unchanged.
   */
  private async validateOrderReceipt(
    user: User,
    orderTotal: OrderTotal,
  ): Promise<void> {
    const [download] = await Promise.all([
      this.page.waitForEvent("download"),
      this.generatePdfOrderButton.click(),
    ]);

    const pdfParser = new PDFParse({
      data: await readFile(await download.path()),
    });

    try {
      const { text } = await pdfParser.getText();

      expect(text).toContain(user.firstName);
      expect(text).toContain(user.lastName);
      expect(text).toContain(user.postalCode);
      expect(text).toContain(orderTotal.subtotal);
      expect(text).toContain(orderTotal.tax);
      expect(text).toContain(orderTotal.total);
    } finally {
      await pdfParser.destroy();
    }
  }
}
