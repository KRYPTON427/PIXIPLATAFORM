import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Python copiado desde el paquete «pyodide».
    "public/python/pyodide-*/**",
  ]),
  {
    // Código instalado desde los registros de Animate UI y Rare UI (shadcn CLI).
    // Se mantiene tal como lo publican sus autores.
    files: [
      "src/components/animate-ui/**",
      "src/components/ui/**",
      "src/hooks/**",
      "src/lib/get-strict-context.tsx",
    ],
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/refs": "off",
      "react-hooks/static-components": "off",
    },
  },
]);

export default eslintConfig;
