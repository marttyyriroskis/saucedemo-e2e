import { Page, Locator, expect } from "@playwright/test";
import { LoginPageInterface } from "./login-page.interface";
import { Constants } from "../../common/constants";

export class LoginPage implements LoginPageInterface {
  private readonly inventoryContainer: Locator;
  private readonly loginButton: Locator;
  private readonly passwordInput: Locator;
  private readonly usernameInput: Locator;

  constructor(private readonly page: Page) {
    this.inventoryContainer = this.page.locator(
      '[data-test="inventory-container"]',
    );
    this.loginButton = this.page.locator('[data-test="login-button"]');
    this.passwordInput = this.page.locator('[data-test="password"]');
    this.usernameInput = this.page.locator('[data-test="username"]');
  }

  async login(
    username: string = Constants.USERNAME,
    password: string = Constants.PASSWORD,
  ): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    await expect(this.page).toHaveURL(`${Constants.BASE_URL}/inventory.html`);
    await expect(this.inventoryContainer).toBeVisible();
  }
}
