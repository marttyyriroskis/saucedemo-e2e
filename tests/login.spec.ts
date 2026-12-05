import { fixtures as test } from "../fixtures/fixtures";

test("User can log in", async ({ loginPage }) => {
  await loginPage.login();
});
