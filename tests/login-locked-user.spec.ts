import { lockedOutCredentials } from "../domain/test-objects/test-login";
import { fixtures as test } from "../fixtures/fixtures";

test("Locked out user cannot log in", async ({ loginFlow }) => {
  await loginFlow.attemptLogin(lockedOutCredentials);
});
