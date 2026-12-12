import { OrderTotal } from "./order-total";

export interface OrderReceipt {
  orderTotal: OrderTotal;
  text: string;
}
