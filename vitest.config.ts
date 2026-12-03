import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

// `npm test`            → testele rulează pe exercises/ (codul TĂU)
// `npm run test:solutions` → testele rulează pe solutions/ (verificare)
const folder = process.env.SOLUTIONS === "1" ? "solutions" : "exercises";
const abs = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@arrays": abs(`./01-arrays/${folder}`),
      "@objects": abs(`./02-objects-maps-sets/${folder}`),
    },
  },
  test: {
    include: ["**/tests/**/*.test.ts"],
  },
});
