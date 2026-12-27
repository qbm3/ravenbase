import styles from "./Bars.module.css";

/** Columns of blue light that step up to the middle, with a dotted line between them. A soft light passes over them from left to right. */
export function Bars({ heights }: { heights: number[] }) {
  return (
    <div className={styles.bars} aria-hidden="true">
      {heights.map((height, i) => (
        <i key={i} style={{ height: `${height}%`, "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
}
