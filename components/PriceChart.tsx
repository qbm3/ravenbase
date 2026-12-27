"use client";

import { useId, type PointerEvent } from "react";
import type { Point } from "@/lib/markets";
import styles from "./PriceChart.module.css";

const WIDTH = 1200;
const HEIGHT = 360;
/** The line stops short of the right edge, so the last price has room to stand out. `full` runs it to the edge. */
const REACH = 0.94;
/** With `full`, the marker stays this many points inside the edge, so the dot and the band are never cut. */
const INSIDE = 3;

const top = (height: number) => 0.8 - height * 0.6;

/** A smooth line through every point. */
const curve = (p: [number, number][]) =>
  p.slice(1).reduce((path, [x, y], i) => {
    const [x0, y0] = p[i];
    const before = p[i - 1] ?? p[i];
    const after = p[i + 2] ?? p[i + 1];
    const handles = [x0 + (x - before[0]) / 6, y0 + (y - before[1]) / 6, x - (after[0] - x0) / 6, y - (after[1] - y0) / 6];
    return `${path}C${[...handles, x, y].map((n) => n.toFixed(1)).join(" ")}`;
  }, `M${p[0].map((n) => n.toFixed(1)).join(" ")}`);

type Props = {
  points: Point[];
  /** The point under the pointer, or null for the last one. */
  marked: number | null;
  onMark: (index: number | null) => void;
  label: string;
  full?: boolean;
  className?: string;
};

/** A smooth price line. Moving across it marks a price with a level, a band and a dot. */
export function PriceChart({ points, marked, onMark, label, full = false, className = "" }: Props) {
  const fill = useId();
  const last = points.length - 1;
  const reach = full ? 1 : REACH;
  const at = Math.min(marked ?? last, full ? last - INSIDE : last);
  const line = curve(points.map((p, i) => [(i / last) * WIDTH * reach, top(p.height) * HEIGHT]));
  const left = `${(at / last) * reach * 100}%`;
  const level = `${top(points[at].height) * 100}%`;

  const track = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const share = (e.clientX - box.left) / box.width / reach;
    onMark(Math.max(0, Math.min(last, Math.round(share * last))));
  };

  return (
    <div className={`${styles.plot} ${className}`} onPointerMove={track} onPointerDown={track} onPointerLeave={() => onMark(null)}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" role="img" aria-label={label}>
        <defs>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f52ff" stopOpacity=".34" />
            <stop offset="1" stopColor="#1f52ff" stopOpacity=".04" />
          </linearGradient>
        </defs>
        <path d={`${line}V${HEIGHT}H0Z`} fill={`url(#${fill})`} />
        <path d={line} fill="none" stroke="#5f84ff" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* The level of the marked price, and the band under it. */}
      <i className={styles.level} style={{ top: level }} />
      <i className={styles.band} style={{ left, top: level }} />
      <i className={styles.dot} style={{ left, top: level }} />
    </div>
  );
}
