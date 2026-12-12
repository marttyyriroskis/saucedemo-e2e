import { User } from "../../../domain/models/user";
import { OrderReceipt } from "../../../domain/models/order-receipt";

export interface CheckoutFlowInterface {
  cancelOrder(user: User): Promise<void>;
  placeOrder(user: User): Promise<OrderReceipt>;
}
