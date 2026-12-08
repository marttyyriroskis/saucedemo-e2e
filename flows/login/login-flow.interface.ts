import { Credentials } from "../../domain/models/credentials";

export interface LoginFlowInterface {
  login(credentials: Credentials): Promise<void>;
}
