import { expect, Page } from "@playwright/test";
import { InputFields } from "../components/input-fields";
import { Button, InputField, Label } from "../../domain/enums/enums";
import { User } from "../../domain/models/user";
import { Buttons } from "../components/buttons";
import { Links } from "../components/links";
import { OrderTotal } from "../../domain/models/order-total";
import { Labels } from "../components/labels";
import { PDFParse } from "pdf-parse";
import { readFile } from "node:fs/promises";

export class CheckoutPage {
  private readonly buttons: Buttons;
  private readonly inputs: InputFields;
  private readonly labels: Labels;
  private readonly links: Links;

  constructor(private readonly page: Page) {
    this.buttons = new Buttons(this.page);
    this.inputs = new InputFields(this.page);
    this.labels = new Labels(this.page);
    this.links = new Links(this.page);
  }

  async cancelOrder(): Promise<void> {
    await this.buttons.click(Button.CANCEL);
    expect(this.buttons.isVisible(Button.REMOVE_ITEM)).toBeTruthy();

    await this.links.navigateToShoppingCart();
  }

  async fillCheckoutInformation(user: User): Promise<void> {
    await this.inputs.fill(InputField.FIRST_NAME, user.firstName);
    await this.inputs.fill(InputField.LAST_NAME, user.lastName);
    await this.inputs.fill(InputField.POSTAL_CODE, user.postalCode);

    await this.buttons.click(Button.CONTINUE);
  }

  async placeOrder(user: User): Promise<void> {
    // TODO: Assert item name remains the same
    const orderTotal: OrderTotal = {
      subtotal: await this.getOrderAmount(Label.SUBTOTAL),
      tax: await this.getOrderAmount(Label.TAX),
      total: await this.getOrderAmount(Label.TOTAL),
    };

    await this.buttons.click(Button.FINISH);
    await this.validateOrderReceipt(user, orderTotal);
  }

  /**
   * Extracts order amount as "$X.XX", matching the format of the Order Receipt
   * PDF.
   */
  private async getOrderAmount(label: Label): Promise<string> {
    const text = await this.labels.getInnerText(label);
    const amount = text.match(/\$\d+\.\d{2}/);

    if (!amount) {
      throw new Error(`Could not find an order amount in "${text}".`);
    }

    return amount[0];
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
      this.buttons.click(Button.GENERATE_PDF_ORDER),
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
