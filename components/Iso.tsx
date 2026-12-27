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
  const { left, top, width, height } = bounds(Array.from({ length: 80 }, (_, i) => drawings[drawing](i * 0.25, i % 2)).flat());
  return [left - 0.1, top - 0.1, width + 0.2, height + 0.2].map((n) => n.toFixed(2)).join(" ");
};

/**
 * A line drawing built from blocks. The blocks drop into place as it scrolls into view, then
 * move gently.
 * Pointing at its card wakes it up. Touch screens have no pointer, so there it wakes in the middle of the screen. */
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
    let awake = false;
    let energy = 0;
    const card = svg.closest("a, [data-lively]") ?? svg;
    const touch = matchMedia("(hover: none)").matches;
    const wake = () => (awake = true);
    const rest = () => (awake = false);

    const draw = (now: number) => {
      // A pause, such as another tab, does not make the drawing jump.
      const passed = Math.min(now - before, 50) / 1000;
      energy += ((awake ? 1 : 0) - energy) * (1 - Math.exp(-passed * (awake ? 9 : 4)));
      time += passed * (0.8 + energy);
      before = now;
      drawings[drawing](time, energy).flatMap(faces).forEach((d, i) => paths[i].setAttribute("d", d));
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
    const middle = new IntersectionObserver(([entry]) => (awake = entry.isIntersecting), { rootMargin: "-38% 0px" });
    if (touch) middle.observe(svg);
    else {
      card.addEventListener("pointerenter", wake);
      card.addEventListener("pointerleave", rest);
      card.addEventListener("focusin", wake);
      card.addEventListener("focusout", rest);
    }
    calm.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      middle.disconnect();
      card.removeEventListener("pointerenter", wake);
      card.removeEventListener("pointerleave", rest);
      card.removeEventListener("focusin", wake);
      card.removeEventListener("focusout", rest);
      calm.removeEventListener("change", update);
    };
  }, [drawing]);

  return (
    <svg ref={ref} className={`${styles.iso} ${className}`} viewBox={frame(drawing)} aria-hidden="true">
      <Blocks blocks={drawings[drawing](0, 0)} />
    </svg>
  );
}
