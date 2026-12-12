import { expect, Locator, Page } from "@playwright/test";
import { ErrorMessage } from "../../domain/enums/enums";

export class Errors {
  private readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.errorMessage = this.page.getByTestId("error");
  }

  async assertIsVisible(error: ErrorMessage): Promise<void> {
    switch (error) {
      case ErrorMessage.LOCKED_OUT:
        await expect(this.errorMessage.getByText(error)).toBeVisible();
        break;
      default:
        throw new Error(`Unknown error: ${error}`);
    }
  }
}
