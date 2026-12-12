import { Credentials } from "../../../domain/models/credentials";
import { ErrorMessage } from "../../../domain/enums/enums";

export interface LoginFlowInterface {
  assertErrorIsVisible(error: ErrorMessage): Promise<void>;
  assertLoginSuccessful(): Promise<void>;
  login(credentials: Credentials): Promise<void>;
}
