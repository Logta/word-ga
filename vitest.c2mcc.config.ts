import { defineConfig } from "vitest/config";
import base from "./vite.config";

const coverage = {
  provider: "custom" as const,
  customProviderModule: "@logta/vitest-coverage-c2mcc",
  include: ["src/**/*.{ts,tsx}"],
  exclude: ["src/main.tsx", "src/**/*.d.ts", "src/**/*.test.*", "src/testUtils/**", "src/ga/__mocks__/**"],
  reporter: ["text", "json", "html"],
  reportsDirectory: "coverage-c2mcc",
  c2mcc: { c0c1: true },
};

export default defineConfig({ ...base, test: { ...base.test, coverage } });
