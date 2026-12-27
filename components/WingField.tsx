"use client";

import { useCallback, useRef } from "react";
import { useCanvas, type Scene } from "@/lib/canvas";

const GAP = 15;
const REACH = 170;

type Props = {
  className?: string;
  /** Vertical center of the turning, as a share of the height. */
  center: number;
  /** The quiet circle around the words, and how far out the marks reach. */
  inner: number;
  outer: number;
  /** Vertical squash: 1 is a circle. */
  flat: number;
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** A lattice of small wing marks that brightens in three slowly turning arms and leans toward the pointer. */
export function WingField({ className, center, inner, outer, flat }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  const create = useCallback(
    (el: HTMLCanvasElement): Scene => {
      const host = el.parentElement!;
      const pointer = { x: -1e4, y: -1e4 };
      let turn = 0;
      const move = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        const box = el.getBoundingClientRect();
        pointer.x = e.clientX - box.left;
        pointer.y = e.clientY - box.top;
      };
      const leave = () => (pointer.x = -1e4);
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);

      return {
        draw(ctx, w, h, _time, delta, still) {
          if (!still) turn += delta * 0.00016;
          const scale = Math.min(1, Math.max(0.72, w / 1300));
          const cy = h * center;
          const levels: number[][] = Array.from({ length: 7 }, () => []);

          for (let j = 0, y = GAP / 2; y < h; y += GAP, j++) {
            for (let i = 0, x = GAP / 2; x < w; x += GAP, i++) {
              const dx = x - w / 2;
              const dy = (y - cy) * flat;
              const r = Math.hypot(dx, dy) / scale;
              const wave = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
              const grain = wave - Math.floor(wave);
              const angle = Math.atan2(dy, dx);
              const arm = Math.max(0, Math.cos(3 * (angle - turn) + r * 0.0052));
              const ring = clamp((r - inner) / 190) * clamp((outer - r) / 330);
              let light = arm * arm * ring * (0.3 + 0.7 * grain) + 0.055 * Math.min(1, r / 600) * grain;
              let heading = angle + 1.75;
              const distance = Math.hypot(x - pointer.x, y - pointer.y);
              if (distance < REACH) {
                light = Math.max(light, (1 - distance / REACH) * 0.85);
                heading = Math.atan2(pointer.y - y, pointer.x - x);
              }
              if (light >= 0.03) levels[Math.min(6, Math.floor(light * 7))].push(x, y, heading, 2.2 + 3.6 * Math.min(1, light * 1.2));
            }
          }

          levels.forEach((marks, level) => {
            ctx.fillStyle = `rgba(255,255,255,${((level + 0.7) / 7.6).toFixed(3)})`;
            ctx.beginPath();
            for (let i = 0; i < marks.length; i += 4) {
              const [x, y, heading, size] = marks.slice(i, i + 4);
              const c = Math.cos(heading) * size;
              const s = Math.sin(heading) * size;
              ctx.moveTo(x + c, y + s);
              ctx.lineTo(x - c * 0.9 - s * 0.85, y - s * 0.9 + c * 0.85);
              ctx.lineTo(x - c * 0.35, y - s * 0.35);
              ctx.lineTo(x - c * 0.9 + s * 0.85, y - s * 0.9 - c * 0.85);
              ctx.closePath();
            }
            ctx.fill();
          });
        },
        destroy() {
          host.removeEventListener("pointermove", move);
          host.removeEventListener("pointerleave", leave);
        },
      };
    },
    [center, inner, outer, flat],
  );

  useCanvas(ref, create, 1.5);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
