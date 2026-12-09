import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Static export has no image optimizer, so next/image would add nothing over <img>.
  { rules: { "@next/next/no-img-element": "off", "import/no-anonymous-default-export": "off" } },
  globalIgnores([".next/**", "out/**", "next-env.d.ts"]),
]);
