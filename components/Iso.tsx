import { bounds, faces, type Block } from "@/lib/iso";
import styles from "./Iso.module.css";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => (
    <g key={i} className={styles.block} data-tone={block.tone ?? "dark"} style={{ "--i": i / blocks.length } as React.CSSProperties}>
      {faces(block).map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  ));
}

/** A line drawing built from blocks. The blocks drop into place as it scrolls into view. */
export function Iso({ blocks, className = "" }: { blocks: Block[]; className?: string }) {
  const { left, top, width, height } = bounds(blocks);
  return (
    <svg className={`${styles.iso} ${className}`} viewBox={`${left - 0.1} ${top - 0.1} ${width + 0.2} ${height + 0.2}`} aria-hidden="true">
      <Blocks blocks={blocks} />
    </svg>
  );
}
