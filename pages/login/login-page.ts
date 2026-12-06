import { Page, Locator, expect } from "@playwright/test";
import { LoginPageInterface } from "./login-page.interface";
import { Constants } from "../../common/constants";
import { Credentials } from "../../domain/models/credentials";

export class LoginPage implements LoginPageInterface {
  private readonly inventoryContainer: Locator;
  private readonly loginButton: Locator;
  private readonly passwordInput: Locator;
  private readonly usernameInput: Locator;

  constructor(private readonly page: Page) {
    this.inventoryContainer = this.page.getByTestId("inventory-container");
    this.loginButton = this.page.getByTestId("login-button");
    this.passwordInput = this.page.getByTestId("password");
    this.usernameInput = this.page.getByTestId("username");
  }

  async login(credentials: Credentials): Promise<void> {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);
    await this.loginButton.click();

    await expect(this.page).toHaveURL(`${Constants.BASE_URL}/inventory.html`);
    await expect(this.inventoryContainer).toBeVisible();
  }
}
