"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import styles from "./PageTransition.module.css";

const COVER = 520;
const REVEAL = 620;
/** If a page takes longer than this, the pixels clear anyway. */
const PATIENCE = 5000;
/** The part of the time that one pixel takes to fade. */
const FADE = 0.12;

const Travel = createContext<(href: string) => void>(() => {});
export const useTravel = () => useContext(Travel);

/** Between pages, blue pixels climb over the old page and then clear, bottom first, from the new one. */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const patience = useRef<ReturnType<typeof setTimeout>>(undefined);
  const covered = useRef(false);

  const play = useCallback((covering: boolean, done: () => void) => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const size = Math.ceil(w / (w < 700 ? 8 : 18));
    const columns = Math.ceil(w / size);
    const rows = Math.ceil(h / size);
    el.width = w;
    el.height = h;
    el.dataset.on = "";
    const cells = Array.from({ length: columns * rows }, (_, i) => {
      const row = Math.floor(i / columns);
      const climb = (rows - 1 - row) / rows;
      return { x: (i % columns) * size, y: h - (rows - row) * size, start: (climb * 0.62 + Math.random() * 0.38) * (1 - FADE) };
    });
    const began = performance.now();
    const draw = () => {
      const t = Math.min(1, (performance.now() - began) / (covering ? COVER : REVEAL));
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#1f52ff";
      for (const { x, y, start } of cells) {
        const shown = Math.max(0, Math.min(1, (t - start) / FADE));
        ctx.globalAlpha = covering ? shown : 1 - shown;
        ctx.fillRect(x, y, size, size);
      }
      if (t < 1) frame.current = requestAnimationFrame(draw);
      else done();
    };
    cancelAnimationFrame(frame.current);
    draw();
  }, []);

  const reveal = useCallback(() => {
    if (!covered.current) return;
    covered.current = false;
    clearTimeout(patience.current);
    play(false, () => delete canvas.current?.dataset.on);
  }, [play]);

  const travel = useCallback(
    (href: string) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return router.push(href);
      if (canvas.current?.dataset.on !== undefined) return;
      router.prefetch(href);
      play(true, () => {
        covered.current = true;
        patience.current = setTimeout(reveal, PATIENCE);
        router.push(href);
      });
    },
    [play, reveal, router],
  );

  // The new page is in place once the address changes. Two frames give it time to paint.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(reveal));
    return () => cancelAnimationFrame(id);
  }, [pathname, reveal]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      clearTimeout(patience.current);
    },
    [],
  );

  return (
    <Travel.Provider value={travel}>
      {children}
      <canvas ref={canvas} className={styles.pixels} aria-hidden="true" />
    </Travel.Provider>
  );
}
