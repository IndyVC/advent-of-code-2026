/** Split input into lines. */
export const lines = (input: string): string[] => input.split("\n");

export function assert<T = unknown>(
  unknown: T,
): asserts unknown is NonNullable<T> {
  if (unknown === undefined || unknown === null) {
    throw new Error("assert unknown is undefined or null");
  }
}
