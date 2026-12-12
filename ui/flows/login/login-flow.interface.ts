import { Credentials } from "../../../domain/models/credentials";
import { LoginError } from "../../../domain/enums/enums";

export interface LoginFlowInterface {
  attemptLogin(
    badCredentials: Credentials,
    expectedError: LoginError,
  ): Promise<void>;
  login(credentials: Credentials): Promise<void>;
}
