import { run } from "@aockit/core";

const part1 = (grid: string[]) => {
    const width = grid[0].length;
    const height = grid.length;

    let squares = 0;

    for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
            for (let sqsize = 1; sqsize < Math.min(width - x, height - y); sqsize++) {
                if (grid[y][x] !== "#") continue;
                if (grid[y + sqsize][x] !== "#") continue;
                if (grid[y][x + sqsize] !== "#") continue;
                if (grid[y + sqsize][x + sqsize] !== "#") continue;

                squares++;
            }
        }
    }

    return squares;
};

const part2 = (grid: string[]) => {
    const width = grid[0].length;
    const height = grid.length;
    const points = new Set<string>();

    let squares = 0;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (grid[y][x] === "#") {
                points.add(`${x},${y}`);
            }
        }
    }

    const hasPoint = (x: number, y: number): boolean => points.has(`${x},${y}`);

    squares = 0;

    for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
            for (let sqsize = 1; sqsize < Math.max(width, height); sqsize++) {
                for (let rot = 0; rot < sqsize; rot++) {
                    if (!hasPoint(x, y)) continue;
                    if (!hasPoint(x + sqsize - rot, y + rot)) continue;
                    if (!hasPoint(x - rot, y + sqsize - rot)) continue;
                    if (!hasPoint(x + sqsize - rot * 2, y + sqsize)) continue;

                    squares++;
                }
            }
        }
    }

    return squares;
};

run({
    part1: ({ readInput }) => part1(readInput("lines")),
    part2: ({ readInput }) => part2(readInput("lines")),
});
