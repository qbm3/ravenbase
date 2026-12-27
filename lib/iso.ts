/** A block in an isometric drawing: where it stands, its size, and how it is painted. */
export type Block = { at: [number, number, number]; size: [number, number, number]; tone?: "dark" | "blue" | "white" | "lemon" };

const COS = Math.cos(Math.PI / 6);

export const project = ([x, y, z]: number[]): [number, number] => [(x - y) * COS, (x + y) / 2 - z];

const path = (points: number[][]) => `M${points.map((p) => project(p).map((n) => n.toFixed(2)).join(" ")).join("L")}Z`;

/** The three faces that can be seen: top, left and right. */
export function faces({ at: [x, y, z], size: [w, d, h] }: Block) {
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  return [
    path([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]),
    path([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]),
    path([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]),
  ];
}

export function bounds(blocks: Block[]) {
  const corners = blocks.flatMap(({ at: [x, y, z], size: [w, d, h] }) =>
    [[x, y, z + h], [x + w, y + d, z], [x + w, y, z], [x, y + d, z]].map(project),
  );
  const xs = corners.map((c) => c[0]);
  const ys = corners.map((c) => c[1]);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Moves from 0 to 1 and back once per period, resting at both ends. Seconds in, 0 to 1 out. */
const swing = (time: number, period: number) => {
  const wave = Math.max(0, Math.min(1, 0.5 - 0.75 * Math.cos((time / period) * Math.PI * 2)));
  return wave * wave * (3 - 2 * wave);
};

/** Blocks are painted in order, so each list runs from the back to the front and from the bottom up. */
export const candles = (time = 0): Block[] =>
  [1.2, 0.7, 1.7, 1.3, 2.2].flatMap((start, i): Block[] => {
    const x = 0.7 + i * 1.3;
    const low = start + 0.42 * Math.sin(time * (0.9 + i * 0.13)) * (i % 2 ? -1 : 1);
    const body = [1.3, 1.1, 1.2, 1.6, 1.9][i] + 0.4 * Math.sin(time * (1.35 - i * 0.11));
    const tone = i === 4 ? "white" : i % 2 ? "dark" : "blue";
    return [
      { at: [x + 0.27, 1.67, 0], size: [0.06, 0.06, low] },
      { at: [x, 1.4, low], size: [0.6, 0.6, body], tone },
      { at: [x + 0.27, 1.67, low + body], size: [0.06, 0.06, 0.6] },
    ];
  });

/** One drawing for each market. Each takes the time in seconds and returns its blocks at that moment. */
export const drawings = {
  // Candles follow the market up and down.
  stocks: (time) => [{ at: [0, 0, -0.2], size: [7.1, 3.4, 0.2] }, ...candles(time)],

  // Bars lift off the pile one after another, then settle back.
  metals: (time) => {
    const middle = swing(time - 0.25, 5) * 0.55;
    const peak = middle + swing(time, 5) * 0.75;
    return [
      ...range(3).map((i): Block => ({ at: [0, i * 1.5, 0], size: [3.6, 1.2, 0.9] })),
      ...range(2).map((i): Block => ({ at: [0, 0.75 + i * 1.5, 0.9 + middle], size: [3.6, 1.2, 0.9], tone: i ? "blue" : "dark" })),
      { at: [0, 1.5, 1.8 + peak], size: [3.6, 1.2, 0.9], tone: "white" },
    ];
  },

  // One fund opens up to show the many assets inside it.
  etfs: (time) => {
    const step = 1.2 + swing(time, 6) * 0.42;
    return range(27).map((i): Block => {
      const [z, y, x] = [Math.floor(i / 9), Math.floor(i / 3) % 3, i % 3];
      const tone = i === 26 ? "white" : [8, 14, 20, 23, 24].includes(i) ? "blue" : "dark";
      return { at: [(x - 1) * step, (y - 1) * step, (z - 1) * step], size: [1.1, 1.1, 1.1], tone };
    });
  },

  // Each company grows taller than the last.
  ipos: (time) =>
    range(5).map((i): Block => {
      const full = 0.5 + i * 0.85;
      const grown = 1 - swing(time - i * 0.16, 6) * (0.2 + i * 0.13);
      return { at: [i * 1.25, 0, 0], size: [1.1, 2.6, full * grown], tone: i === 4 ? "white" : i > 1 ? "blue" : "dark" };
    }),

  // Sheets fan apart and slide past each other.
  securities: (time) => {
    const open = swing(time, 5.5);
    const slide = 0.35 + 0.35 * open;
    return range(5).map((i): Block => ({
      at: [i % 2 ? slide : 0, i % 2 ? 0 : slide, i * (0.72 + open * 0.42)],
      size: [3.8, 3.8, 0.22],
      tone: i === 4 ? "white" : i === 2 ? "blue" : "dark",
    }));
  },

  // The columns rise steadily and carry the roof with them.
  bonds: (time) => {
    const height = 2.1 + swing(time, 6) * 0.9;
    const column = (x: number, y: number, tone?: Block["tone"]): Block => ({ at: [x, y, 0.6], size: [0.55, 0.55, height], tone });
    return [
      { at: [0, 0, 0], size: [4.8, 4, 0.3] },
      { at: [0.3, 0.3, 0.3], size: [4.2, 3.4, 0.3] },
      ...range(3).map((i) => column(0.6 + i * 1.5, 0.6)),
      column(0.6, 1.7),
      column(3.6, 1.7, "blue"),
      ...range(3).map((i) => column(0.6 + i * 1.5, 2.85, "blue")),
      { at: [0.2, 0.2, 0.6 + height], size: [4.4, 3.6, 0.45], tone: "white" },
    ];
  },
} satisfies Record<string, (time: number) => Block[]>;

export type Drawing = keyof typeof drawings;
