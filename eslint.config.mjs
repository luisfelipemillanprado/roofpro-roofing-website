import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

/* the Next.js docs config: Core Web Vitals + TypeScript rules, Prettier last to drop the conflicting ones */
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  /* eslint-config-next's default ignores */
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
