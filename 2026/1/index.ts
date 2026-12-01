import { run } from "@aockit/core";

const parseInput = (rawInput: string) => rawInput.trim().split("\n");

const solve = (input: string[], slicer: (arr: number[]) => number[]) => {
  const cache: Record<string, number> = {};
  for (const id of input) {
    if (!cache.hasOwnProperty(id)) {
      cache[id] = 0;
    } else {
      cache[id] = ++cache[id];
    }
  }

  return slicer(
    Object.entries(cache)
      .sort((a, b) => b[1] - a[1])
      .map((a) => Number(a[0])),
  ).reduce((a, b) => a * b);
};

const part1 = (input: string[]) => solve(input, (a) => a.slice(0, 3));
const part2 = (input: string[]) => solve(input, (a) => a.slice(-3));

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`.trim();

run({
  part1: ({ input }) => part1(parseInput(input)),
  part2: ({ input }) => part2(parseInput(input)),

  tests: [
    {
      name: "Part 1",
      input: example,
      expected: 186276,
      solution: ({ input }) => part1(parseInput(input)),
    },
    {
      name: "Part 2",
      input: example,
      expected: 193050,
      solution: ({ input }) => part2(parseInput(input)),
    },
  ],
});
