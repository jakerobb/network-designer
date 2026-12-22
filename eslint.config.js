import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import {defineConfig, globalIgnores} from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended, reactHooks.configs.flat.recommended],
    languageOptions: {globals: globals.browser},
    // The code came from a site that was linted more loosely, and it keeps some state in objects that it changes
    // in place, which the newer React rules reject. Warnings until that's reworked.
    rules: {
      "no-case-declarations": "warn",
      "no-empty-pattern": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
    },
  },
]);
