import { Credentials } from "../../domain/models/credentials";

export interface LoginPageInterface {
  login(credentials: Credentials): Promise<void>;
}
