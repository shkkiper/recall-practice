import { defineConfig, devices } from "@playwright/test";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

// The frontend URL. `just verify` brings the app up (compose) before running
// these flows, so the config does not start servers itself.
const baseURL = process.env.E2E_BASE_URL ?? "http://localhost:5173";

function chromiumExecutable(): string | undefined {
  const browsersPath = process.env.PLAYWRIGHT_BROWSERS_PATH;
  if (!browsersPath) {
    return undefined;
  }

  const shellDir = readdirSync(browsersPath).find((name) =>
    name.startsWith("chromium_headless_shell-"),
  );
  if (!shellDir) {
    return undefined;
  }

  const candidates = [
    join(browsersPath, shellDir, "chrome-linux", "headless_shell"),
    join(
      browsersPath,
      shellDir,
      "chrome-headless-shell-linux64",
      "chrome-headless-shell",
    ),
  ];

  return candidates.find((candidate) => existsSync(candidate));
}

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "list" : "line",
  use: {
    baseURL,
    trace: "on-first-retry",
    launchOptions: {
      executablePath: chromiumExecutable(),
    },
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
