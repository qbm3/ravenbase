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

/**
 * How far a drawing is open, 0 to 1. On its own it only breathes a little. `energy` goes from 0 to 1
 * while the visitor points at it, which opens it at once and keeps it bouncing.
 */
const open = (time: number, energy: number, period: number, late = 0) =>
  swing(time - late, period) * 0.26 * (1 - energy) + (0.72 + 0.28 * Math.sin((time - late) * 3)) * energy;

/** Blocks are painted in order, so each list runs from the back to the front and from the bottom up. */
export const candles = (time = 0, energy = 0): Block[] =>
  [1.2, 0.7, 1.7, 1.3, 2.2].flatMap((start, i): Block[] => {
    const x = 0.7 + i * 1.3;
    const low = start + (0.16 + 0.42 * energy) * Math.sin(time * (0.9 + i * 0.13)) * (i % 2 ? -1 : 1);
    const body = [1.3, 1.1, 1.2, 1.6, 1.9][i] + (0.14 + 0.5 * energy) * Math.sin(time * (1.35 - i * 0.11));
    const tone = i === 4 ? "white" : i % 2 ? "dark" : "blue";
    return [
      { at: [x + 0.27, 1.67, 0], size: [0.06, 0.06, low] },
      { at: [x, 1.4, low], size: [0.6, 0.6, body], tone },
      { at: [x + 0.27, 1.67, low + body], size: [0.06, 0.06, 0.6] },
    ];
  });

/** One drawing for each market. Each takes the time in seconds and the energy, and returns its blocks at that moment. */
export const drawings = {
  // Candles follow the market up and down.
  stocks: (time, energy) => [{ at: [0, 0, -0.2], size: [7.1, 3.4, 0.2] }, ...candles(time, energy)],

  // Bars lift off the pile one after another, then settle back.
  metals: (time, energy) => {
    const middle = open(time, energy, 5, 0.25) * 0.6;
    const peak = middle + open(time, energy, 5) * 0.85;
    return [
      ...range(3).map((i): Block => ({ at: [0, i * 1.5, 0], size: [3.6, 1.2, 0.9] })),
      ...range(2).map((i): Block => ({ at: [0, 0.75 + i * 1.5, 0.9 + middle], size: [3.6, 1.2, 0.9], tone: i ? "blue" : "dark" })),
      { at: [0, 1.5, 1.8 + peak], size: [3.6, 1.2, 0.9], tone: "white" },
    ];
  },

  // One fund opens up to show the many assets inside it.
  etfs: (time, energy) => {
    const step = 1.2 + open(time, energy, 6) * 0.5;
    return range(27).map((i): Block => {
      const [z, y, x] = [Math.floor(i / 9), Math.floor(i / 3) % 3, i % 3];
      const tone = i === 26 ? "white" : [8, 14, 20, 23, 24].includes(i) ? "blue" : "dark";
      return { at: [(x - 1) * step, (y - 1) * step, (z - 1) * step], size: [1.1, 1.1, 1.1], tone };
    });
  },

  // Each company grows taller than the last.
  ipos: (time, energy) =>
    range(5).map((i): Block => {
      const full = 0.5 + i * 0.85;
      const grown = 0.62 + open(time, energy, 6, i * 0.3) * (0.3 + i * 0.05);
      return { at: [i * 1.25, 0, 0], size: [1.1, 2.6, full * grown], tone: i === 4 ? "white" : i > 1 ? "blue" : "dark" };
    }),

  // Sheets fan apart and slide past each other.
  securities: (time, energy) => {
    const spread = open(time, energy, 5.5);
    const slide = 0.35 + 0.45 * spread;
    return range(5).map((i): Block => ({
      at: [i % 2 ? slide : 0, i % 2 ? 0 : slide, i * (0.72 + spread * 0.5)],
      size: [3.8, 3.8, 0.22],
      tone: i === 4 ? "white" : i === 2 ? "blue" : "dark",
    }));
  },

  // The columns rise steadily and carry the roof with them.
  bonds: (time, energy) => {
    const height = 2.1 + open(time, energy, 6) * 1.1;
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
} satisfies Record<string, (time: number, energy: number) => Block[]>;

export type Drawing = keyof typeof drawings;
