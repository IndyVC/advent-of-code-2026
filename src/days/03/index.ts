import { lines } from "../../utils/index.ts";

type Tree = "#";
type Ground = ".";
type Point = {
  x: number;
  y: number;
};

class Square {
  constructor(
    public x1: Point,
    public x2: Point,
    public x3: Point,
    public x4: Point,
  ) {}

  unique() {
    const points = [this.x1, this.x2, this.x3, this.x4].sort((a, b) => {
      if (a.x < b.x) {
        return -1;
      }
      if (a.x > b.x) {
        return 1;
      }
      if (a.y < b.y) {
        return -1;
      }
      if (a.y > b.y) {
        return 1;
      }
      return 0;
    });
    return points.map((p) => `(${p.x},${p.y})`).join(",");
  }
}

const matrix = (input: string) => {
  const result: Array<Array<Tree | Ground>> = [];
  const rows = lines(input);
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    const columns = row?.split("");
    columns?.forEach((value, c) => {
      if (!result[r]) {
        result.push([]);
      }

      if (!result[r]![c]) {
        result[r]?.push(value as Tree | Ground);
      }
    });
  }

  return result;
};

export function part1(input: string) {
  const plan = matrix(input);
  const size = plan.length;
  let amountOfSquares = 0;

  for (let row = 0; row < size - 1; row++) {
    for (let column = 0; column < size - 1; column++) {
      for (let attempt = 1; attempt < size; attempt++) {
        // guard boundaries
        const isWithinBounds = row + attempt < size && column + attempt < size;
        if (!isWithinBounds) continue;

        const topLeft = plan[row]![column];
        const bottomLeft = plan[row + attempt]![column];
        const topRight = plan[row]![column + attempt];
        const bottomRight = plan[row + attempt]![column + attempt];

        if (
          topLeft === "#" &&
          bottomLeft === "#" &&
          topRight === "#" &&
          bottomRight === "#"
        ) {
          amountOfSquares++;
        }
      }
    }
  }

  return amountOfSquares;
}

/**
 * @returns Ground or Tree, Ground is out of bounds too
 */
const getSafeValue = (
  point: Point,
  plan: Array<Array<Ground | Tree>>,
): Ground | Tree => {
  return point.y < plan.length &&
    point.x < plan.length &&
    point.x >= 0 &&
    point.y >= 0
    ? (plan[point.y]![point.x] as Tree | Ground)
    : ".";
};
export function part2(input: string) {
  const plan = matrix(input);
  const size = plan.length;

  const squares: Array<Square> = [];
  const keys: Set<string> = new Set();

  for (let row = 0; row < size - 1; row++) {
    for (let col = 0; col < size - 1; col++) {
      const x0 = plan[row]![col]!;
      // if point x0 is not a match skip
      if (x0 !== "#") {
        continue;
      }
      for (let rrow = row; rrow < size; rrow++) {
        for (let rcol = col; rcol < size; rcol++) {
          // x1 cannot be the same as x0
          if (row === rrow && col === rcol) {
            continue;
          }
          const x1 = plan[rrow]![rcol];
          // if point x1 is not a match skip
          if (x1 === "#") {
            const point1: Point = { x: col, y: row };
            const point2: Point = { x: rcol, y: rrow };

            const dX = point2.x - point1.x;
            const dY = point2.y - point1.y;

            // only 2 optional squares, clockwise or counterclockwise (- or + the deltas)
            const point3A: Point = { x: point1.x - dY, y: point1.y + dX };
            const point4A: Point = { x: point2.x - dY, y: point2.y + dX };

            if (
              getSafeValue(point3A, plan) === "#" &&
              getSafeValue(point4A, plan) === "#"
            ) {
              const square = new Square(point1, point2, point3A, point4A);
              const key = square.unique();
              if (!keys.has(key)) {
                squares.push(square);
                keys.add(key);
              }
            }
            const point3B: Point = { x: point1.x + dY, y: point1.y - dX };
            const point4B: Point = { x: point2.x + dY, y: point2.y - dX };

            if (
              getSafeValue(point3B, plan) === "#" &&
              getSafeValue(point4B, plan) === "#"
            ) {
              const square = new Square(point1, point2, point3B, point4B);
              const key = square.unique();
              if (!keys.has(key)) {
                squares.push(square);
                keys.add(key);
              }
            }
          }
        }
      }
    }
  }
  console.log(squares);

  return squares.length;
}
