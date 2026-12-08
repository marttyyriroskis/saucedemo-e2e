import { CheckoutFlowInterface } from "../flows/checkout/checkout-flow.interface";
import { InventoryFlowInterface } from "../flows/inventory/inventory-flow.interface";
import { LoginFlowInterface } from "../flows/login/login-flow.interface";

export type FlowFixtures = {
  checkoutFlow: CheckoutFlowInterface;
  inventoryFlow: InventoryFlowInterface;
  loginFlow: LoginFlowInterface;
};
