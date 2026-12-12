import { Credentials } from "../../domain/models/credentials";

export interface LoginFlowInterface {
  attemptLogin(badCredentials: Credentials): Promise<void>;
  login(credentials: Credentials): Promise<void>;
}
