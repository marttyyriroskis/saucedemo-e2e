import { User } from "../../domain/models/user";

export interface CheckoutPageInterface {
  placeOrder(user: User): Promise<void>;
}
