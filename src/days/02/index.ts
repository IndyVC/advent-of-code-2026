import { readFileSync } from "node:fs";
import { assert } from "../../utils/index.ts";

export function part1(input: string) {
  // "The waypoints appear in a repeating pattern of six colors … The robot starts at a red waypoint."
  const COLORS = "roygbv";

  // "The robot always goes to the very next waypoint of the indicated color."
  // 1 -> 4 = 3
  // 4 -> 1 = -3 + 6 = 3 because of the modulo
  const calculateDistance = (distance: number, modulo: number) =>
    ((distance % modulo) + modulo) % modulo;

  const program = input;

  let pos = 0; // color index of current waypoint (0 = red)
  let total = 0;

  for (const c of program) {
    const target = COLORS.indexOf(c);
    if (target < 0) throw new Error(`bad char: ${JSON.stringify(c)}`);
    total += calculateDistance(target - pos - 1, 6) + 1;
    pos = target;
  }

  return total;
}

export function part2(input: string) {
  const COLORS = "roygbv";

  const calculateDistance = (distance: number, modulo: number) =>
    ((distance % modulo) + modulo) % modulo;

  console.log(((4 % 6) + 6) % 6);
  console.log(((-1 % 6) + 6) % 6);

  const program = input;
  const sortedByLongestDistance = program
    .split("")
    .sort(
      (a, b) =>
        calculateDistance(COLORS.indexOf(b) - 1, COLORS.length) -
        calculateDistance(COLORS.indexOf(a) - 1, COLORS.length),
    )
    .join("");
  console.log(sortedByLongestDistance);

  let pos = 0; // color index of current waypoint (0 = red)
  let total = 0;

  for (const instruction of sortedByLongestDistance) {
    const target = COLORS.indexOf(instruction);
    if (target < 0) throw new Error(`bad char: ${JSON.stringify(instruction)}`);
    total += calculateDistance(target - pos - 1, 6) + 1;
    pos = target;
  }

  return total;
}
