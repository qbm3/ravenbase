"use client";

import { useEffect, type RefObject } from "react";

export type Frame = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number, delta: number, still: boolean) => void;
export type Scene = { draw: Frame; destroy?: () => void };

/**
 * Runs a canvas scene. The loop stops while the canvas is off screen, and `still` is true
 * when the visitor asked for reduced motion.
 */
export function useCanvas(ref: RefObject<HTMLCanvasElement | null>, create: (el: HTMLCanvasElement) => Scene, maxRatio = 2) {
  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const scene = create(el);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(maxRatio, window.devicePixelRatio || 1);
      if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
        el.width = Math.round(w * ratio);
        el.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      scene.draw(ctx, w, h, time, Math.min(60, time - last), reduced.matches);
      last = time;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) {
          last = performance.now();
          frame = requestAnimationFrame(loop);
        }
      },
      { rootMargin: "100px" },
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.destroy?.();
    };
  }, [ref, create, maxRatio]);
}
