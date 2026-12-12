import { Page } from "@playwright/test";
import { LoginFlowInterface } from "./login-flow.interface";
import { Credentials } from "../../../domain/models/credentials";
import { ErrorMessage } from "../../../domain/enums/enums";
import { LoginPage } from "../../pages/login-page";

export class LoginFlow implements LoginFlowInterface {
  private readonly loginPage: LoginPage;

  constructor(private readonly page: Page) {
    this.loginPage = new LoginPage(this.page);
  }

  async assertErrorIsVisible(error: ErrorMessage): Promise<void> {
    await this.loginPage.assertErrorIsVisible(error);
  }

  async assertLoginSuccessful(): Promise<void> {
    await this.loginPage.assertLoginSuccessful();
  }

  async login(credentials: Credentials): Promise<void> {
    await this.loginPage.login(credentials);
  }
}
