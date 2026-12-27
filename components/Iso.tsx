"use client";

import { useEffect, useRef } from "react";
import { bounds, drawings, faces, type Block, type Drawing } from "@/lib/iso";
import styles from "./Iso.module.css";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => (
    <g key={i} className={styles.block} data-tone={block.tone ?? "dark"} style={{ "--i": i / blocks.length } as React.CSSProperties}>
      {faces(block).map((d, face) => (
        <path key={face} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  ));
}

/** Room for every position that a drawing passes through, so it never leaves its frame. */
const frame = (drawing: Drawing) => {
  const { left, top, width, height } = bounds(Array.from({ length: 80 }, (_, i) => drawings[drawing](i * 0.25)).flat());
  return [left - 0.1, top - 0.1, width + 0.2, height + 0.2].map((n) => n.toFixed(2)).join(" ");
};

/** A line drawing built from blocks. The blocks drop into place as it scrolls into view, then keep moving while it is on screen. */
export function Iso({ drawing, className = "" }: { drawing: Drawing; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current!;
    const paths = svg.querySelectorAll("path");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0;
    let time = 0;
    let before = 0;
    let visible = false;

    const draw = (now: number) => {
      // A pause, such as another tab, does not make the drawing jump.
      time += Math.min(now - before, 50) / 1000;
      before = now;
      drawings[drawing](time).flatMap(faces).forEach((d, i) => paths[i].setAttribute("d", d));
      request = requestAnimationFrame(draw);
    };
    const update = () => {
      cancelAnimationFrame(request);
      if (!visible || calm.matches) return;
      before = performance.now();
      request = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(svg);
    calm.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      calm.removeEventListener("change", update);
    };
  }, [drawing]);

  return (
    <svg ref={ref} className={`${styles.iso} ${className}`} viewBox={frame(drawing)} aria-hidden="true">
      <Blocks blocks={drawings[drawing](0)} />
    </svg>
  );
}
