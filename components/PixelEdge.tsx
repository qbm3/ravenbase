import styles from "./PixelEdge.module.css";

const COLUMNS = 36;
const ROWS = 2;

/** A fixed shuffle, so the server and the browser draw the same pixels. */
const chance = (n: number) => {
  const wave = Math.sin(n * 91.7) * 43758.5453;
  return wave - Math.floor(wave);
};

/** The edge of a blue section breaks into pixels that fill in as it scrolls up the screen. */
export function PixelEdge({ side, color }: { side: "top" | "bottom"; color: string }) {
  return (
    <div className={styles.edge} data-side={side} style={{ "--color": color } as React.CSSProperties} aria-hidden="true">
      {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
        const row = Math.floor(i / COLUMNS);
        const away = side === "top" ? ROWS - 1 - row : row;
        const order = (away + chance(i + (side === "top" ? 1 : 77)) * 1.5) / (ROWS + 0.5);
        return <i key={i} data-fixed={order < 0.42 || undefined} style={{ "--order": order.toFixed(3) } as React.CSSProperties} />;
      })}
    </div>
  );
}
