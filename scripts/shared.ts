import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function parseDay(raw: string | undefined): string {
  const n = Number(raw);
  if (!raw || !Number.isInteger(n) || n < 1 || n > 25) {
    throw new Error(`Expected a day between 1 and 25, got "${raw ?? ""}"`);
  }
  return String(n).padStart(2, "0");
}

export function dayDir(day: string): string {
  return path.join(ROOT, "src", "days", day);
}

export function loadEnv(): void {
  try {
    process.loadEnvFile(path.join(ROOT, ".env"));
  } catch {
    // no .env file — that's fine
  }
}
