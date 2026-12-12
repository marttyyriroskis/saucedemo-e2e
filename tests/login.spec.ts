import { standardCredentials } from "../domain/test-objects/test-login";
import { fixtures as test } from "../fixtures/fixtures";

test("User can log in", async ({ loginFlow }) => {
  await loginFlow.login(standardCredentials);
  await loginFlow.assertLoginSuccessful();
});
