import { CheckoutPageInterface } from "../pages/checkout/checkout-page.interface";
import { InventoryPageInterface } from "../pages/inventory/inventory-page.interface";
import { LoginPageInterface } from "../pages/login/login-page.interface";

export type PageFixtures = {
  checkoutPage: CheckoutPageInterface;
  inventoryPage: InventoryPageInterface;
  loginPage: LoginPageInterface;
};
