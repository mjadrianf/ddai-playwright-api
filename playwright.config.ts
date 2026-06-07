import { defineConfig } from "@playwright/test";
import { config as envConfig } from "./src/config/env";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    ["json", { outputFile: "results.json" }], // <- lo consume la QA Console
  ],
  use: {
    baseURL: envConfig.baseURL,
    extraHTTPHeaders: { "Content-Type": "application/json" },
  },
});
