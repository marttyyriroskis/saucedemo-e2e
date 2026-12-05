export interface LoginPageInterface {
  login(username?: string, password?: string): Promise<void>;
}
