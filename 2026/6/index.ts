import { run } from "@aockit/core";

const buildMap = (lines: string[]) => {
  let map: Record<string, Set<string>> = {};
  for (const line of lines) {
    const [a, b] = line.split("-");
    for (const c of b.split(",")) {
      map[a] ??= new Set();
      map[a].add(c);
      map[c] ??= new Set();
      map[c].add(a);
    }
  }

  const entries = Object.entries(map);
  const biMap: Record<string, string> = {};
  const size = Math.sqrt(entries.length);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xs = x === 0 || x === size - 1;
      const ys = y === 0 || y === size - 1;
      const nt = xs && ys ? 2 : xs || ys ? 3 : 4;
      const ns: string[] = [];
      if (x !== 0) ns.push(biMap[`${x - 1},${y}`]);
      if (y !== 0) ns.push(biMap[`${x},${y - 1}`]);
      const i = entries.findIndex(([id, set]) => set.size === nt && ns.every((n) => set.has(n)));
      const id = entries.splice(i, 1)[0][0];
      biMap[`${x},${y}`] = id;
      biMap[id] = `${x},${y}`;
    }
  }

  return { biMap, size };
};

const part1 = (input: string[]) => {
  const { biMap, size } = buildMap(input);
  const mid = (size - 1) / 2;
  return biMap[`${mid},${mid}`];
};

const part2 = (input: string[]) => {
  const seeds = [
    [47, 30],
    [29, 59],
    [56, 35],
  ];

  const { biMap } = buildMap(input);
  const xy = (s: string): [number, number] => s.split(",").map(Number) as [number, number];
  const transforms: (([x, y]: [number, number]) => [number, number])[] = [
    ([x, y]) => [x, y],
    ([x, y]) => [x, -y],
    ([x, y]) => [-x, y],
    ([x, y]) => [-x, -y],
    ([x, y]) => [y, x],
    ([x, y]) => [y, -x],
    ([x, y]) => [-y, x],
    ([x, y]) => [-y, -x],
  ];

  for (const t of transforms) {
    const [x, y] = t(xy(biMap[1]));
    const [dx, dy] = [seeds[0][0] - x, seeds[0][1] - y];
    if (
      seeds.every(([tx, ty], i) => {
        const [x, y] = t(xy(biMap[i + 1]));
        return x + dx === tx && y + dy === ty;
      })
    ) {
      const [x, y] = t(xy(biMap[2026]));
      return `${x + dx},${y + dy}`;
    }
  }
};

run({
  part1: ({ readInput }) => part1(readInput("lines")),
  part2: ({ readInput }) => part2(readInput("lines")),
});
