import { Page } from "@playwright/test";
import { InputFields } from "../components/input-fields";
import {
  Button,
  Container,
  ErrorMessage,
  InputField,
} from "../../domain/enums/enums";
import { Credentials } from "../../domain/models/credentials";
import { Buttons } from "../components/buttons";
import { Errors } from "../components/errors";
import { Containers } from "../components/containers";

export class LoginPage {
  private readonly buttons: Buttons;
  private readonly containers: Containers;
  private readonly errors: Errors;
  private readonly inputFields: InputFields;

  constructor(private readonly page: Page) {
    this.buttons = new Buttons(this.page);
    this.containers = new Containers(this.page);
    this.errors = new Errors(this.page);
    this.inputFields = new InputFields(this.page);
  }

  async assertErrorIsVisible(error: ErrorMessage): Promise<void> {
    await this.errors.assertIsVisible(error);
  }

  async assertLoginSuccessful(): Promise<void> {
    await this.containers.assertIsVisible(Container.INVENTORY);
  }

  async login(badCredentials: Credentials): Promise<void> {
    await this.inputFields.fill(InputField.USERNAME, badCredentials.username);
    await this.inputFields.fill(InputField.PASSWORD, badCredentials.password);
    await this.buttons.click(Button.LOGIN);
  }
}
