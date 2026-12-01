# Advent of Code 2026 (TypeScript)

Runs TypeScript directly with [tsx](https://tsx.is) — no build step.

## Zero AI

Every solution in `src/days/` is written entirely by hand. **No AI is used to solve the puzzles**: no chat assistants, no code generation, and not even AI tab completion (Copilot, Cursor Tab, etc.).

The point of this repo is to keep my TypeScript development skills sharp, and that only works if I write the code myself.

> The tooling around the solutions (the `scripts/` runner and scaffolder, project config) was set up with Claued Code, that's it :). It contains no puzzle logic.

## Setup

```bash
npm install
cp .env.example .env   # optional: add AOC_SESSION to auto-download inputs
```

## Commands

| Command                              | What it does                                                         |
| ------------------------------------ | -------------------------------------------------------------------- |
| `npm run new 3`                      | Scaffold `src/days/03/` (solution, test, `example.txt`, `input.txt`) |
| `npm run day 3`                      | Run both parts against `input.txt`                                   |
| `npm run day 3 -- --example`         | Run against `example.txt` (`-e`)                                     |
| `npm run day 3 -- --part 2`          | Run only one part (`-p 2`)                                           |
| `npm run day 3 -- --input other.txt` | Run against any file (`-i`)                                          |
| `npm test` / `npm run test:watch`    | Run the per-day example tests with Vitest                            |
| `npm run typecheck`                  | Type-check everything                                                |

Each day exports `part1(input)` and `part2(input)`; input is passed with trailing whitespace trimmed. Shared helpers (`lines`, `blocks`, `ints`, `grid`, `sum`, …) live in `src/utils`.

Puzzle inputs (`input.txt`) are git-ignored, as Advent of Code asks that they not be shared.
