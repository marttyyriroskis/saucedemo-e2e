import { Locator, Page } from "@playwright/test";
import { InputField } from "../../domain/enums/enums";

export class InputFields {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = this.page.getByTestId("firstName");
    this.lastNameInput = this.page.getByTestId("lastName");
    this.postalCodeInput = this.page.getByTestId("postalCode");
  }

  async fill(field: InputField, value: string): Promise<void> {
    switch (field) {
      case InputField.FIRST_NAME:
        await this.firstNameInput.fill(value);
        break;
      case InputField.LAST_NAME:
        await this.lastNameInput.fill(value);
        break;
      case InputField.POSTAL_CODE:
        await this.postalCodeInput.fill(value);
        break;
    }
  }
}
