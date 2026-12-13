import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import playwright from "eslint-plugin-playwright";
import tseslint from "typescript-eslint";

export default defineConfig(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["tests/**/*.ts"],
    plugins: { playwright },
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      "playwright/expect-expect": "off", // Disable requiring expect statements in tests since these are handled in flows
    },
  },
  {
    files: ["**/*.ts"],
    rules: {
      "no-console": "warn",
    },
  },
);
