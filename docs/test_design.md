# Test Design

This document identifies Saucedemo's key features and risks and explains how they are tested in the scope of this project.

## Analysis

Saucedemo is a simple webshop. The user logs in, adds a product to cart, and makes a purchase. This is its business core: the thing it was meant to do.

There are, of course, alternate ways of using Saucedemo. These features are less critical: without them, the user could still achieve what they came to do with little to no hassle. This is why three features in particular should be covered by automated test cases:

1. Logging in,
2. Adding a product to cart and
3. Placing an order.

## Design

The core features should be covered first by positive test cases, because one of these features failing poses a significant product risk.

The rest of the test cases should still cover core functionality, but from a more critical viewpoint. Locked-out users should not be able to log in; removing an item from cart should decrease the order total accordingly; and cancelling a purchase should preserve the cart as-is.

With this in mind, the final test cases are (in order of priority):

1. Log in user
2. Successfully make a reservation
3. Successfully place an order
4. Remove item from cart
5. Attempt log in with locked-out user
6. Cancel purchase

## Implementation

TODO: How does this test suite validate the chosen key features and risks?
TODO: Risk-based execution order?

**Requirements**:

- Implement 4–6 automated tests that best cover site’s core features and risks
- Tests must use a web-browser (no API-only solutions)
- No fixed sleeps
- Clear locator strategy (avoid brittle selectors)
- Maintainable structure (Page Objects or clear Keyword-structure)
