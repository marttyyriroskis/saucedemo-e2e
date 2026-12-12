import { CheckoutFlowInterface } from "../ui/flows/checkout/checkout-flow.interface";
import { InventoryFlowInterface } from "../ui/flows/inventory/inventory-flow.interface";
import { LoginFlowInterface } from "../ui/flows/login/login-flow.interface";

export type FlowFixtures = {
  checkoutFlow: CheckoutFlowInterface;
  inventoryFlow: InventoryFlowInterface;
  loginFlow: LoginFlowInterface;
};
