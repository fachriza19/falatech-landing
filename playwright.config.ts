import { defineConfig } from "@playwright/test";
const offline = process.env.PW_STATIC === "1";
export default defineConfig({
  projects: process.env.PW_BIN
    ? [
        { name: "flow", grep: /navigation/ },
        {
          name: "mobile",
          grep: /touch controls/,
          use: { hasTouch: true, isMobile: true },
        },
        { name: "layouts", grep: /layout matrix/ },
      ]
    : undefined,
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  timeout: 120000,
  use: {
    baseURL: "http://127.0.0.1:3476",
    launchOptions: process.env.PW_BIN
      ? {
          executablePath: process.env.PW_BIN,
          args: ["--single-process", "--no-zygote", "--disable-gpu"],
        }
      : {},
    actionTimeout: 6000,
    trace: "off",
  },
  webServer: offline
    ? undefined
    : {
        command: "pnpm exec next start -H 127.0.0.1 -p 3476",
        env: { DISABLE_SMTP: "true" },
        url: "http://127.0.0.1:3476/api/health",
      },
});
