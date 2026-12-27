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

/** Blocks are painted in order, so each list runs from the back to the front and from the bottom up. */
export const candles = (base = 0): Block[] =>
  [1.2, 0.7, 1.7, 1.3, 2.2].flatMap((low, i): Block[] => {
    const x = 0.7 + i * 1.3;
    const body = [1.3, 1.1, 1.2, 1.6, 1.9][i];
    const tone = i === 4 ? "white" : i % 2 ? "dark" : "blue";
    return [
      { at: [x + 0.27, 1.67, base], size: [0.06, 0.06, low] },
      { at: [x, 1.4, base + low], size: [0.6, 0.6, body], tone },
      { at: [x + 0.27, 1.67, base + low + body], size: [0.06, 0.06, 0.6] },
    ];
  });

export const drawings: Record<"stocks" | "metals" | "etfs" | "ipos" | "securities" | "bonds", Block[]> = {
  stocks: [{ at: [0, 0, -0.2], size: [7.1, 3.4, 0.2] }, ...candles()],
  metals: [
    ...range(3).map((i): Block => ({ at: [0, i * 1.5, 0], size: [3.6, 1.2, 0.9] })),
    ...range(2).map((i): Block => ({ at: [0, 0.75 + i * 1.5, 0.9], size: [3.6, 1.2, 0.9], tone: i ? "blue" : "dark" })),
    { at: [0, 1.5, 1.8], size: [3.6, 1.2, 0.9], tone: "white" },
  ],
  etfs: range(27).map((i) => {
    const [z, y, x] = [Math.floor(i / 9), Math.floor(i / 3) % 3, i % 3];
    const tone = i === 26 ? "white" : [8, 14, 20, 23, 24].includes(i) ? "blue" : "dark";
    return { at: [x * 1.28, y * 1.28, z * 1.28], size: [1.1, 1.1, 1.1], tone };
  }),
  ipos: range(5).map((i): Block => ({ at: [i * 1.25, 0, 0], size: [1.1, 2.6, 0.5 + i * 0.85], tone: i === 4 ? "white" : i > 1 ? "blue" : "dark" })),
  securities: range(5).map((i): Block => ({ at: [i % 2 ? 0.35 : 0, i % 2 ? 0 : 0.35, i * 0.95], size: [3.8, 3.8, 0.22], tone: i === 4 ? "white" : i === 2 ? "blue" : "dark" })),
  bonds: [
    { at: [0, 0, 0], size: [4.8, 4, 0.3] },
    { at: [0.3, 0.3, 0.3], size: [4.2, 3.4, 0.3] },
    ...range(3).map((i): Block => ({ at: [0.6 + i * 1.5, 0.6, 0.6], size: [0.55, 0.55, 2.2] })),
    { at: [0.6, 1.7, 0.6], size: [0.55, 0.55, 2.2] },
    { at: [3.6, 1.7, 0.6], size: [0.55, 0.55, 2.2], tone: "blue" },
    ...range(3).map((i): Block => ({ at: [0.6 + i * 1.5, 2.85, 0.6], size: [0.55, 0.55, 2.2], tone: "blue" })),
    { at: [0.2, 0.2, 2.8], size: [4.4, 3.6, 0.45], tone: "white" },
  ],
};
