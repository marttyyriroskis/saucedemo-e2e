import { Page, Locator, expect } from "@playwright/test";
import { LoginFlowInterface } from "./login-flow.interface";
import { Credentials } from "../../../domain/models/credentials";
import { LoginError } from "../../../domain/enums/enums";

export class LoginFlow implements LoginFlowInterface {
  private readonly errorMessage: Locator;
  private readonly inventoryContainer: Locator;
  private readonly loginButton: Locator;
  private readonly passwordInput: Locator;
  private readonly usernameInput: Locator;

  constructor(private readonly page: Page) {
    this.errorMessage = this.page.getByTestId("error");
    this.inventoryContainer = this.page.getByTestId("inventory-container");
    this.loginButton = this.page.getByTestId("login-button");
    this.passwordInput = this.page.getByTestId("password");
    this.usernameInput = this.page.getByTestId("username");
  }

  async attemptLogin(
    badCredentials: Credentials,
    expectedError: LoginError,
  ): Promise<void> {
    await this.usernameInput.fill(badCredentials.username);
    await this.passwordInput.fill(badCredentials.password);

    await this.loginButton.click();

    await expect(this.errorMessage.getByText(expectedError)).toBeVisible();
  }

  async login(credentials: Credentials): Promise<void> {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);

    await this.loginButton.click();

    await expect(this.page).toHaveURL(
      `https://www.saucedemo.com/inventory.html`,
    );

    await expect(this.inventoryContainer).toBeVisible();
  }
}
