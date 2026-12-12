import { Locator, Page } from "@playwright/test";
import { Label } from "../../domain/enums/enums";

export class Labels {
  private readonly subTotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;

  constructor(private readonly page: Page) {
    this.subTotalLabel = this.page.getByTestId("subtotal-label");
    this.taxLabel = this.page.getByTestId("tax-label");
    this.totalLabel = this.page.getByTestId("total-label");
  }

  async getInnerText(label: Label): Promise<string> {
    switch (label) {
      case Label.SUBTOTAL:
        const subTotal = await this.subTotalLabel.innerText();

        if (subTotal === null) {
          throw new Error("Subtotal label not found");
        }

        return subTotal;
      case Label.TAX:
        const tax = await this.taxLabel.innerText();

        if (tax === null) {
          throw new Error("Tax label not found");
        }

        return tax;
      case Label.TOTAL:
        const total = await this.totalLabel.innerText();

        if (total === null) {
          throw new Error("Total label not found");
        }

        return total;
    }
  }

  async getTextContent(label: Label): Promise<string> {
    switch (label) {
      case Label.SUBTOTAL:
        const subTotal = await this.subTotalLabel.textContent();
        if (subTotal === null) {
          throw new Error("Subtotal label not found");
        }
        return subTotal;
      case Label.TAX:
        const tax = await this.taxLabel.textContent();
        if (tax === null) {
          throw new Error("Tax label not found");
        }
        return tax;
      case Label.TOTAL:
        const total = await this.totalLabel.textContent();
        if (total === null) {
          throw new Error("Total label not found");
        }
        return total;
    }
  }
}
