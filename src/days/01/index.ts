import { assert, lines } from "../../utils/index.ts";

type ContainerID = number;
type Count = number;
type ContainerMap = Map<ContainerID, Count>;
type ContainerEntry = [ContainerID, Count];

/**
 * Transform a list of strings into a map of ids with their occurrences
 * @param input .txt file with `\n` as separator.
 * @returns the amount of times a ID occurs
 */
const createMap = (input: string): ContainerMap => {
  const rows = lines(input);
  const countPerContainerId: ContainerMap = new Map<number, number>();

  for (const _row of rows) {
    const row = parseInt(_row);
    const count = countPerContainerId.get(row) ?? 0;
    countPerContainerId.set(row, count + 1);
  }

  return countPerContainerId;
};

const calculateResult = (...containers: Array<ContainerEntry>) =>
  containers.at(0)![0] * containers.at(1)![0] * containers.at(2)![0];

export function part1(input: string) {
  const countPerContainerId = createMap(input);

  const orderedByCountDesc = Array.from(countPerContainerId).sort(
    (containerA, containerB) => containerB[1] - containerA[1],
  );

  const first = orderedByCountDesc.at(0);
  const second = orderedByCountDesc.at(1);
  const third = orderedByCountDesc.at(2);
  assert(first);
  assert(second);
  assert(third);

  return calculateResult(first, second, third);
}

export function part2(input: string) {
  const countPerContainerId = createMap(input);

  const orderedByCountAsc = Array.from(countPerContainerId).sort(
    (containerA, containerB) => containerA[1] - containerB[1],
  );

  const first = orderedByCountAsc.at(0);
  const second = orderedByCountAsc.at(1);
  const third = orderedByCountAsc.at(2);
  assert(first);
  assert(second);
  assert(third);

  return calculateResult(first, second, third);
}
