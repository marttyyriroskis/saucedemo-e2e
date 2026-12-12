import { CheckoutFlowInterface } from "../ui/flows/checkout/checkout-flow.interface";
import { CartFlowInterface } from "../ui/flows/cart/cart-flow.interface";
import { LoginFlowInterface } from "../ui/flows/login/login-flow.interface";

export type FlowFixtures = {
  checkoutFlow: CheckoutFlowInterface;
  cartFlow: CartFlowInterface;
  loginFlow: LoginFlowInterface;
};
