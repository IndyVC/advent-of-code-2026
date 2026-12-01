/**
 * Usage: npm run day <day> [-- --part 1|2] [--example] [--input path/to/file.txt]
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { dayDir, parseDay } from "./shared.ts";

type Solution = (input: string) => unknown | Promise<unknown>;

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    part: { type: "string", short: "p" },
    example: { type: "boolean", short: "e", default: false },
    input: { type: "string", short: "i" },
  },
});

const day = parseDay(positionals[0]);
const dir = dayDir(day);
const modulePath = path.join(dir, "index.ts");
if (!existsSync(modulePath)) {
  console.error(`Day ${day} does not exist yet. Create it with: npm run new ${Number(day)}`);
  process.exit(1);
}

const inputPath = values.input
  ? path.resolve(values.input)
  : path.join(dir, values.example ? "example.txt" : "input.txt");
if (!existsSync(inputPath)) {
  console.error(`Input file not found: ${path.relative(process.cwd(), inputPath)}`);
  process.exit(1);
}
const input = readFileSync(inputPath, "utf8").replace(/\r\n/g, "\n").trimEnd();

const mod = (await import(pathToFileURL(modulePath).href)) as Record<string, Solution | undefined>;
const parts = values.part ? [values.part] : ["1", "2"];

console.log(`Day ${day} — ${path.relative(process.cwd(), inputPath)}`);
for (const part of parts) {
  const fn = mod[`part${part}`];
  if (typeof fn !== "function") {
    console.log(`  Part ${part}: (not exported)`);
    continue;
  }
  const start = performance.now();
  const result = await fn(input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`  Part ${part}: ${String(result)}  \x1b[2m(${ms} ms)\x1b[0m`);
}
