"use client";

import { useEffect, useRef } from "react";
import styles from "./Scramble.module.css";

const SMALL = "abcdeghknopqsuvxyz";
const LARGE = "ABCDEGHKNPRSUVXYZ";
const pick = (from: string) => from[Math.floor(Math.random() * from.length)];

/**
 * A link's words. They scramble and settle from left to right when the mouse reaches the link,
 * and once when `play` turns true. The real text keeps its place, so nothing around it moves.
 */
export function Scramble({ children, play = false }: { children: string; play?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const noise = useRef<HTMLSpanElement>(null);
  const run = useRef<() => void>(undefined);

  useEffect(() => {
    const el = root.current!;
    const link = el.closest("a, button") ?? el;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      delete el.dataset.on;
    };
    run.current = () => {
      if (calm.matches) return;
      stop();
      el.dataset.on = "";
      const length = Math.min(700, 280 + children.length * 22);
      const began = performance.now();
      let changed = 0;
      const draw = (now: number) => {
        const settled = ((now - began) / length) * children.length;
        if (settled >= children.length) return stop();
        // New letters every 45 ms: slow enough to see, fast enough to feel random.
        if (now - changed > 45) {
          changed = now;
          noise.current!.textContent = children.replace(/[a-z]/gi, (letter, i) => (i < settled ? letter : pick(letter < "a" ? LARGE : SMALL)));
        }
        frame = requestAnimationFrame(draw);
      };
      noise.current!.textContent = children;
      frame = requestAnimationFrame(draw);
    };
    const enter = (e: Event) => (e as PointerEvent).pointerType === "mouse" && run.current?.();
    link.addEventListener("pointerenter", enter);
    return () => {
      stop();
      link.removeEventListener("pointerenter", enter);
    };
  }, [children]);

  useEffect(() => {
    if (play) run.current?.();
  }, [play]);

  return (
    <span ref={root} className={styles.scramble}>
      <span>{children}</span>
      <span ref={noise} aria-hidden="true" />
    </span>
  );
}
