"use client";

import { useCallback, useRef } from "react";
import { useCanvas, type Scene } from "@/lib/canvas";

const chance = (n: number) => {
  const wave = Math.sin(n * 127.1) * 43758.5453;
  return wave - Math.floor(wave);
};

/** Blue pixels that gather in the top right corner, blink slowly and light up around the pointer. */
export function PixelField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  const create = useCallback((el: HTMLCanvasElement): Scene => {
    const host = el.parentElement!;
    const lit = new Map<number, number>();
    let pointer: [number, number] | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = el.getBoundingClientRect();
      pointer = [e.clientX - box.left, e.clientY - box.top];
    };
    const leave = () => (pointer = null);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);

    return {
      draw(ctx, w, h, time, delta, still) {
        const size = w / (w < 700 ? 9 : 24);
        const columns = Math.round(w / size);
        const rows = Math.ceil(h / size);
        const px = pointer && Math.floor(pointer[0] / size);
        const py = pointer && Math.floor(pointer[1] / size);
        for (let row = 0; row < rows; row++) {
          for (let column = 0; column < columns; column++) {
            const id = row * 100 + column;
            // Dense in the corner, gone by the middle.
            const near = 1 - Math.hypot((columns - 1 - column) / columns / 0.62, row / rows / 0.95);
            const seed = chance(id + 1);
            const blink = still ? 0.7 : 0.5 + 0.5 * Math.sin(time * (0.0005 + seed * 0.0007) + seed * 40);
            let light = near > seed * 0.9 ? Math.min(1, near * 1.5) * blink : 0;
            const touched = !still && px !== null && py !== null && Math.abs(px - column) + Math.abs(py - row) <= 1;
            const glow = touched ? Math.min(1, (lit.get(id) ?? 0) + delta * 0.008) : Math.max(0, (lit.get(id) ?? 0) - delta * 0.0014);
            if (glow > 0) lit.set(id, glow);
            else lit.delete(id);
            light = Math.max(light, glow * (px === column && py === row ? 0.75 : 0.4));
            if (light < 0.02) continue;
            ctx.fillStyle = `rgba(${seed > 0.93 ? "150,176,255" : "31,82,255"},${light.toFixed(3)})`;
            // Whole pixels, so no gaps show between neighbors.
            const x = Math.round(column * size);
            const y = Math.round(row * size);
            ctx.fillRect(x, y, Math.round((column + 1) * size) - x, Math.round((row + 1) * size) - y);
          }
        }
      },
      destroy() {
        host.removeEventListener("pointermove", move);
        host.removeEventListener("pointerleave", leave);
      },
    };
  }, []);

  useCanvas(ref, create, 1);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
