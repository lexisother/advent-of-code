import { run } from "@aockit/core";

const distances = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };

const part1 = (input: string[]) => {
  let currentMod = 0;
  let position = 0;

  for (const ins of input) {
    if (distances[ins] === currentMod) position += 6;

    if (distances[ins] > currentMod) position += distances[ins] - currentMod;
    if (distances[ins] < currentMod) position += distances[ins] + 6 - currentMod;

    currentMod = distances[ins];
  }

  return position;
};

run({
  part1: ({ input }) => part1(input.trim().split("")),
  part2: ({ input }) => 6 * input.length - 5,
});
