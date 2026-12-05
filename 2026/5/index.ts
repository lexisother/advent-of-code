import { run } from "@aockit/core";

const parseInput = (rawInput: string) => rawInput.trim().slice(1, -1).split("] [");

const compute = (val: number, inst: string) => {
    if (/^\d$/.test(inst)) return val === 0 ? Number(inst) : Number(`${val}${inst}`);
    if (/^\*\d$/.test(inst)) return val * Number(inst.slice(1));
    if (/^\/\d$/.test(inst)) return Math.floor(val / Number(inst.slice(1)));
    if (/^\d->\d$/.test(inst)) {
        const [a, b] = inst.split("->");
        return Number(val.toString().replaceAll(a, b));
    }
    if (inst === "oct") return Number(val.toString(8));
    if (inst === "bksp") return Number(val.toString().slice(0, -1));

    console.log("?");
    return 0;
};

const part1 = (input: string[]) => {
    const seen = new Set(["0,0"]);
    const stack = [[0, 0]];

    while (stack.length > 0) {
        const [val, presses] = stack.shift()!;
        for (const inst of input) {
            const res = compute(val, inst);
            const key = `${res},${presses + 1}`;
            if (!seen.has(key)) {
                seen.add(key);
                if (presses < 2) stack.push([res, presses + 1]);
            }
        }
    }

    let total = 0;
    for (const i of seen) {
        const [val, presses] = i.split(",");
        if (presses === "3") total += Number(val);
    }
    return total;
};

const part2 = (input: string[]) => {
    const seen = new Set([0]);
    const stack = [0];

    while (stack.length > 0) {
        const val = stack.shift()!;
        for (const inst of input) {
            const res = compute(val, inst);
            if (res.toString().length <= 4 && !seen.has(res)) {
                seen.add(res);
                stack.push(res);
            }
        }
    }

    let total = 0;
    for (const val of seen) {
        total += val;
    }
    return total;
};

run({
    part1: ({ input }) => part1(parseInput(input)),
    part2: ({ input }) => part2(parseInput(input)),

    tests: [
        {
            name: "Part 1",
            input: "[9] [*9] [/2] [1->9] [oct] [bksp]",
            expected: 4268,
            solution: ({ input }) => part1(parseInput(input)),
        },
        {
            name: "Part 2",
            input: "[9] [*9] [/2] [1->9] [oct] [bksp]",
            expected: 35332647,
            solution: ({ input }) => part2(parseInput(input)),
        },
    ],
});
