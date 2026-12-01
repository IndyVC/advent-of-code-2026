/**
 * Usage: npm run new <day>
 * Creates src/days/<dd>/ with a solution template, test, example.txt and input.txt.
 * Downloads the real input if AOC_SESSION is set in .env.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { dayDir, loadEnv, parseDay, ROOT } from "./shared.ts";

loadEnv();
const day = parseDay(process.argv[2]);
const dir = dayDir(day);

if (existsSync(path.join(dir, "index.ts"))) {
  console.error(`Day ${day} already exists at ${path.relative(ROOT, dir)}`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });

writeFileSync(
  path.join(dir, "index.ts"),
  `import { lines } from "../../utils/index.ts";

export function part1(input: string) {
  const rows = lines(input);
  return undefined;
}

export function part2(input: string) {
  return undefined;
}
`,
);

writeFileSync(
  path.join(dir, "index.test.ts"),
  `import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example = readFileSync(new URL("./example.txt", import.meta.url), "utf8").trimEnd();

describe("day ${day}", () => {
  it("part 1 example", () => {
    expect(part1(example)).toBe(undefined);
  });

  it.todo("part 2 example", () => {
    expect(part2(example)).toBe(undefined);
  });
});
`,
);

writeFileSync(path.join(dir, "example.txt"), "");

const inputPath = path.join(dir, "input.txt");
const session = process.env.AOC_SESSION;
const year = process.env.AOC_YEAR || "2026";
if (session) {
  const res = await fetch(`https://adventofcode.com/${year}/day/${Number(day)}/input`, {
    headers: {
      Cookie: `session=${session}`,
      "User-Agent": "advent-of-code-ts-template",
    },
  });
  if (res.ok) {
    writeFileSync(inputPath, await res.text());
    console.log("Downloaded puzzle input.");
  } else {
    writeFileSync(inputPath, "");
    console.warn(`Could not download input (HTTP ${res.status}); paste it into input.txt.`);
  }
} else {
  writeFileSync(inputPath, "");
}

console.log(`Created ${path.relative(ROOT, dir)}/`);
console.log(`  Paste the example into example.txt${session ? "" : " and your input into input.txt"}.`);
console.log(`  Run:  npm run day ${Number(day)}  (or: npm run day ${Number(day)} -- --example)`);
