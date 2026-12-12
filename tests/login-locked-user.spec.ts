import { ErrorMessage } from "../domain/enums/enums";
import { lockedOutCredentials } from "../domain/test-objects/test-login";
import { fixtures as test } from "../fixtures/fixtures";

test("Locked out user cannot log in", async ({ loginFlow }) => {
  await loginFlow.login(lockedOutCredentials);
  await loginFlow.assertErrorIsVisible(ErrorMessage.LOCKED_OUT);
});
