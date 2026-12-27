"use client";

import { useCallback, useRef } from "react";
import { useCanvas, type Scene } from "@/lib/canvas";

const COUNT = 340;
/** Turns slowly: one full turn takes about four minutes. */
const SPIN = 0.000026;
const SPEED = 0.000055;

const random = (seed: number) => {
  const wave = Math.sin(seed * 127.1) * 43758.5453;
  return wave - Math.floor(wave);
};

// Blue, a dim slate blue and white. Most of them are blue.
const tones = ["31,82,255", "31,82,255", "95,132,255", "52,72,140", "52,72,140", "255,255,255"];

const streaks = Array.from({ length: COUNT }, (_, i) => ({
  angle: ((i + random(i + 0.3)) / COUNT) * Math.PI * 2 * 13,
  depth: random(i + 0.7),
  length: 0.05 + random(i + 1.1) * 0.12,
  width: 0.004 + random(i + 1.9) ** 2 * 0.03,
  tone: tones[Math.floor(random(i + 2.3) * tones.length)],
  speed: 0.6 + random(i + 3.1) * 0.8,
}));

/** A tunnel of light: streaks fly outward from a quiet middle while the whole field turns. */
export function Streaks({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  const create = useCallback((el: HTMLCanvasElement): Scene => {
    const host = el.parentElement!;
    const aim = { x: 0, y: 0 };
    const eye = { x: 0, y: 0 };
    let travel = 0;
    let turn = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = el.getBoundingClientRect();
      aim.x = (e.clientX - box.left) / box.width - 0.5;
      aim.y = (e.clientY - box.top) / box.height - 0.5;
    };
    host.addEventListener("pointermove", move);

    return {
      draw(ctx, w, h, _time, delta, still) {
        if (!still) {
          travel += delta * SPEED;
          turn += delta * SPIN;
          eye.x += (aim.x - eye.x) * 0.04;
          eye.y += (aim.y - eye.y) * 0.04;
        }
        const reach = Math.hypot(w, h) * 0.62;
        // The quiet middle is as wide as the words, so it is wider than it is tall.
        const wide = Math.min(1.35, Math.max(0.8, w / h / 1.15));
        const cx = w / 2 + eye.x * 60;
        const cy = h * 0.5 + eye.y * 40;

        for (const s of streaks) {
          const p = (s.depth + travel * s.speed) % 1;
          const near = 0.2 + p * p * 1.05;
          const far = near + s.length * (0.5 + p * 1.6);
          const light = Math.min(1, p * 2.4) * Math.min(1, (1 - p) * 6);
          if (light < 0.02) continue;
          const a = s.angle + turn;
          const c = Math.cos(a);
          const n = Math.sin(a);
          const at = (r: number, side: number): [number, number] => {
            const half = side * s.width * r * reach * 0.9;
            return [cx + (c * r * reach - n * half) * wide, cy + n * r * reach + c * half];
          };
          const from = at(near, 0);
          const to = at(far, 0);
          if (Math.max(from[0], to[0]) < -40 || Math.min(from[0], to[0]) > w + 40 || Math.max(from[1], to[1]) < -40 || Math.min(from[1], to[1]) > h + 40) continue;
          const paint = ctx.createLinearGradient(...from, ...to);
          paint.addColorStop(0, `rgba(${s.tone},0)`);
          paint.addColorStop(1, `rgba(${s.tone},${(light * 0.95).toFixed(3)})`);
          ctx.fillStyle = paint;
          ctx.beginPath();
          ctx.moveTo(...at(near, -1));
          ctx.lineTo(...at(far, -1));
          ctx.lineTo(...at(far, 1));
          ctx.lineTo(...at(near, 1));
          ctx.closePath();
          ctx.fill();
        }

        // Streaks fade out behind the words, so the words stay easy to read.
        const calm = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        calm.addColorStop(0, "rgba(2,4,9,0.94)");
        calm.addColorStop(0.6, "rgba(2,4,9,0.8)");
        calm.addColorStop(1, "rgba(2,4,9,0)");
        ctx.save();
        ctx.translate(w / 2, h * 0.5);
        ctx.scale(Math.min(w * 0.6, 680), 300);
        ctx.fillStyle = calm;
        ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();
      },
      destroy() {
        host.removeEventListener("pointermove", move);
      },
    };
  }, []);

  useCanvas(ref, create, 1.5);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
