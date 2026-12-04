import { run } from "@aockit/core";

const COLORS = "roygbv";

const isValidPattern = (data: string, pattern: string): boolean => {
  return [...data].every((char, i) => char === "?" || char === pattern[i % pattern.length]);
};

const findShortestPattern = (data: string): number => {
  const search = (pattern: string, position: number): number => {
    if (pattern.length > 0 && isValidPattern(data, pattern)) {
      return pattern.length;
    }

    if (position >= data.length) {
      return data.length;
    }

    let best = data.length;

    for (const color of COLORS) {
      if (data[position] === "?" || data[position] === color) {
        best = Math.min(best, search(pattern + color, position + 1));
      }
    }

    return best;
  };

  return search("", 0);
};

const part1 = (rows: string[]): number =>
  rows.reduce((total, row) => total + findShortestPattern(row), 0);

const part2 = (rows: string[]): number => {
  const data = rows.join("");
  for (let length = 1; length < data.length; length++) {
    const pattern = Array.from({ length }, (_, offset) => {
      for (let i = offset; i < data.length; i += length) {
        if (data[i] !== "?") return data[i];
      }

      return "?";
    }).join("");

    if (isValidPattern(data, pattern)) {
      return length;
    }
  }

  return data.length;
};

run({
  part1: ({ readInput }) => part1(readInput("lines")),
  part2: ({ readInput }) => part2(readInput("lines")),
});
