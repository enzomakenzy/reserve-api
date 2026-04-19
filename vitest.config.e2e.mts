import swc from "unplugin-swc";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["**/*.e2e-spec.ts"],
    globals: true,
    root: "./",
    setupFiles: ["./test/setup-e2e.ts"],
    hookTimeout: 30000,
    testTimeout: 30000
  },
  oxc: false,
  plugins: [
    swc.vite()
  ],
  resolve: {
    tsconfigPaths: true
  }
});
