# Test Design

This document identifies Saucedemo's key features and risks and explains how they are tested in the scope of this project.

## Analysis

Saucedemo is a simple webshop. The user logs in, adds a product to cart, and makes a purchase. This is its business core: the thing it was meant to do. This is why three features in particular should be covered by automated test cases:

1. Logging in
2. Adding an item to cart
3. Placing an order

## Design

The core features should be covered first by positive test cases, because failures in any of them prevent users from making a purchase.

The rest of the test cases should still cover core functionality, but from a more critical viewpoint. Locked-out users should not be able to log in; removing the only item from cart should empty the cart; and cancelling a purchase should preserve the cart as-is.

With this in mind, the final test cases are (in order of risk):

1. Log in user
2. Successfully add an item to cart
3. Successfully place an order
4. Remove only item from cart
5. Attempt log in with locked-out user
6. Cancel an order

This risk assessment is further enforced by numbering the tests by execution order, thus making the highest-risk tests run first.

## Implementation

Tests cover the scenarios mentioned above by performing the action and then asserting the correct outcome:

- A successful login leads to the inventory page
- Adding a product to cart results in the correct product landing there
- Placing an order produces a receipt with expected values
- Removing the only product from cart leaves it empty
- A locked-out login attempt displays an error
- Cancelling an order returns user to cart with its contents unchanged

In addition to functional aspects, non-functional aspects were taken into account for effectiveness and maintainability. The tests use three architectural layers (`flow`, `page`, and `component`) so that no method or locator is mentioned twice. Locators use the `data-test` attribute, and Playwright's waiting behavior is used intead of fixed sleeps.
