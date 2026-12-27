"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent } from "react";
import { useCanvas, type Scene } from "@/lib/canvas";
import { exchanges } from "@/lib/exchanges";
import { LAND } from "@/lib/land";
import styles from "./Globe.module.css";

type Props = { selected: number; onSelect: (index: number) => void; open?: boolean[] };
type Point = [x: number, y: number];
type Box = [left: number, top: number, right: number, bottom: number];
type Pin = { index: number; x: number; y: number; box?: Box };

const RAD = Math.PI / 180;
const ARC_STEPS = 28;
const tiltLimit = (lat: number) => Math.max(-60, Math.min(70, lat));
const KEYS: Record<string, Point> = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] };

/** Where the sun is overhead right now, in radians. Close enough to shade day and night. */
function sunPosition(now: Date) {
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60;
  const dayOfYear = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 0)) / 864e5;
  return { lon: (12 - hours) * 15 * RAD, lat: -23.44 * Math.cos(((dayOfYear + 10) * 2 * Math.PI) / 365) * RAD };
}

function toVector(lon: number, lat: number) {
  return [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
}

/** Points along the great circle between two exchanges, with a height that rises in the middle. */
function buildArc(from: number, to: number) {
  const a = toVector(exchanges[from].lon, exchanges[from].lat);
  const b = toVector(exchanges[to].lon, exchanges[to].lat);
  const angle = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  return Array.from({ length: ARC_STEPS + 1 }, (_, k) => {
    const t = k / ARC_STEPS;
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const [x, y, z] = a.map((v, i) => p * v + q * b[i]);
    return { lon: Math.atan2(y, x) / RAD, lat: Math.asin(Math.max(-1, Math.min(1, z))) / RAD, lift: 1 + (Math.sin(t * Math.PI) * 0.16 * angle) / 1.6 };
  });
}

export function Globe({ selected, onSelect, open }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const props = useRef({ selected, onSelect, open });
  // The view is changed on every frame, so it lives outside React state.
  const view = useRef({ lon: -8, lat: 26, speedX: 0, speedY: 0, idle: 0, target: null as Point | null });

  useEffect(() => {
    props.current = { selected, onSelect, open };
  }, [selected, onSelect, open]);

  useEffect(() => {
    const v = view.current;
    const { lon, lat } = exchanges[selected];
    const turns = Math.round((v.lon - lon) / 360);
    v.target = [lon + turns * 360, Math.max(-32, Math.min(38, lat * 0.8))];
    v.speedX = v.speedY = 0;
  }, [selected]);

  const create = useCallback((el: HTMLCanvasElement): Scene => {
    const v = view.current;
    const font = getComputedStyle(el).fontFamily;
    let pins: Pin[] = [];
    let hovered = -1;
    let drag: { from: Point; start: Point; at: number } | null = null;
    let arcs = { from: -1, paths: [] as ReturnType<typeof buildArc>[] };

    const locate = (e: PointerEvent): Point => {
      const box = el.getBoundingClientRect();
      return [e.clientX - box.left, e.clientY - box.top];
    };
    const pinAt = ([x, y]: Point) => {
      let best: Pin | null = null;
      let nearest = 26;
      for (const pin of pins) {
        const b = pin.box;
        const inside = b && x > b[0] && x < b[2] && y > b[1] && y < b[3];
        const distance = inside ? 0 : Math.hypot(pin.x - x, pin.y - y);
        if (distance < nearest) {
          nearest = distance;
          best = pin;
        }
      }
      return best;
    };

    const down = (e: PointerEvent) => {
      const p = locate(e);
      drag = { from: p, start: p, at: performance.now() };
      v.speedX = v.speedY = 0;
      v.target = null;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      const p = locate(e);
      if (!drag) {
        hovered = pinAt(p)?.index ?? -1;
        el.style.cursor = hovered < 0 ? "grab" : "pointer";
        return;
      }
      const now = performance.now();
      const degrees = 70 / (el.clientWidth * 0.42);
      const dx = (p[0] - drag.from[0]) * degrees;
      const dy = (p[1] - drag.from[1]) * degrees;
      const time = Math.max(8, now - drag.at);
      v.lon -= dx;
      v.lat = tiltLimit(v.lat + dy);
      v.speedX = -dx / time;
      v.speedY = dy / time;
      v.idle = 0;
      drag.from = p;
      drag.at = now;
    };
    const release = (e: PointerEvent) => {
      if (!drag) return;
      const p = locate(e);
      const tapped = e.type === "pointerup" && Math.hypot(p[0] - drag.start[0], p[1] - drag.start[1]) < 6;
      // Holding still before letting go means stop, not throw.
      if (tapped || performance.now() - drag.at > 90) v.speedX = v.speedY = 0;
      drag = null;
      v.idle = 0;
      el.style.cursor = "grab";
      const pin = tapped ? pinAt(p) : null;
      if (pin) props.current.onSelect(pin.index);
    };
    const leave = () => (hovered = -1);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    el.addEventListener("pointerleave", leave);

    const update = (delta: number, still: boolean) => {
      v.idle += delta;
      if (v.target) {
        const k = still ? 1 : 1 - Math.exp(-delta / 190);
        v.lon += (v.target[0] - v.lon) * k;
        v.lat += (v.target[1] - v.lat) * k;
        if (Math.abs(v.target[0] - v.lon) + Math.abs(v.target[1] - v.lat) < 0.05) v.target = null;
        v.idle = 0;
      } else if (!drag && !still) {
        v.lon += v.speedX * delta;
        v.lat = tiltLimit(v.lat + v.speedY * delta);
        const friction = Math.exp(-delta / 420);
        v.speedX *= friction;
        v.speedY *= friction;
        if (v.idle > 2600 && hovered < 0) v.lon += delta * 0.0045 * Math.min(1, (v.idle - 2600) / 1500);
      }
    };

    return {
      draw(ctx, w, h, time, delta, still) {
        update(delta, still);
        const { selected: chosen, open: isOpen } = props.current;
        const R = Math.min(w, h) * 0.42;
        const cx = w / 2;
        const cy = h / 2;
        const sinTilt = Math.sin(v.lat * RAD);
        const cosTilt = Math.cos(v.lat * RAD);
        const project = (lon: number, lat: number, radius = R) => {
          const l = (lon - v.lon) * RAD;
          const f = lat * RAD;
          const across = Math.cos(f) * Math.cos(l);
          return [radius * Math.cos(f) * Math.sin(l), -radius * (cosTilt * Math.sin(f) - sinTilt * across), sinTilt * Math.sin(f) + cosTilt * across];
        };
        const circle = (x: number, y: number, r: number) => {
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        };
        const disc = (r: number, paint: CanvasGradient) => {
          ctx.fillStyle = paint;
          ctx.beginPath();
          circle(0, 0, r);
          ctx.fill();
        };

        ctx.save();
        ctx.translate(cx, cy);

        const halo = ctx.createRadialGradient(0, 0, R * 0.94, 0, 0, R * 1.19);
        halo.addColorStop(0, "rgba(31,82,255,.75)");
        halo.addColorStop(0.35, "rgba(31,82,255,.24)");
        halo.addColorStop(1, "rgba(31,82,255,0)");
        disc(R * 1.19, halo);
        const sea = ctx.createRadialGradient(-R * 0.42, -R * 0.62, R * 0.05, -R * 0.1, -R * 0.15, R * 1.12);
        sea.addColorStop(0, "#1f52ff");
        sea.addColorStop(0.45, "#0a1a5c");
        sea.addColorStop(1, "#04060e");
        disc(R, sea);
        const rim = ctx.createLinearGradient(-R * 0.7, -R * 0.8, R * 0.35, R * 0.5);
        rim.addColorStop(0, "rgba(255,255,255,.95)");
        rim.addColorStop(0.42, "rgba(31,82,255,.8)");
        rim.addColorStop(1, "rgba(31,82,255,.12)");
        ctx.strokeStyle = rim;
        ctx.lineWidth = 2;
        ctx.beginPath();
        circle(0, 0, R);
        ctx.stroke();

        // Land: night then day, each with smaller, softer dots toward the edge.
        const sun = sunPosition(new Date());
        const groups: number[][] = [[], [], [], []];
        for (const [lon, lat] of LAND) {
          const [x, y, depth] = project(lon, lat);
          if (depth < 0.03) continue;
          const light = Math.sin(sun.lat) * Math.sin(lat * RAD) + Math.cos(sun.lat) * Math.cos(lat * RAD) * Math.cos(lon * RAD - sun.lon);
          groups[(light > 0 ? 2 : 0) + (depth > 0.38 ? 1 : 0)].push(x, y);
        }
        const land = ["rgba(31,82,255,.75)", "rgb(31,82,255)", "rgba(255,255,255,.5)", "#fff"];
        groups.forEach((points, i) => {
          ctx.fillStyle = land[i];
          ctx.beginPath();
          for (let j = 0; j < points.length; j += 2) circle(points[j], points[j + 1], (R / 190) * (i % 2 ? 1.32 : 1));
          ctx.fill();
        });

        // Links from the chosen exchange to all the others.
        if (arcs.from !== chosen) {
          arcs = { from: chosen, paths: exchanges.flatMap((_, i) => (i === chosen ? [] : [buildArc(chosen, i)])) };
        }
        arcs.paths.forEach((path, i) => {
          const line = path.map((p) => project(p.lon, p.lat, R * p.lift));
          const visible = ([x, y, depth]: number[]) => depth > 0 || Math.hypot(x, y) > R;
          ctx.strokeStyle = "rgba(255,255,255,.3)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          line.forEach((p, k) => {
            if (!visible(p)) return;
            if (k > 0 && visible(line[k - 1])) ctx.lineTo(p[0], p[1]);
            else ctx.moveTo(p[0], p[1]);
          });
          ctx.stroke();
          if (still) return;
          const t = ((time / 2600 + i * 0.37) % 1) * ARC_STEPS;
          const k = Math.floor(t);
          if (!visible(line[k])) return;
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          circle(line[k][0] + (line[k + 1][0] - line[k][0]) * (t - k), line[k][1] + (line[k + 1][1] - line[k][1]) * (t - k), 2.2);
          ctx.fill();
        });

        // Exchanges. The chosen and hovered ones are placed first, so they always keep their label.
        const size = w < 560 ? 12 : 14;
        ctx.font = `600 ${size}px ${font}`;
        ctx.textBaseline = "middle";
        const rank = (i: number) => (i === chosen ? 2 : i === hovered ? 1 : 0);
        const placed = exchanges
          .map(({ lon, lat }, index) => ({ index, point: project(lon, lat) }))
          .filter(({ point }) => point[2] > 0.12)
          .sort((a, b) => rank(b.index) - rank(a.index));
        const taken: Box[] = [];
        pins = placed.map(({ index, point: [x, y] }) => {
          const active = rank(index) > 0;
          if (index === chosen && !still) {
            const p = (time / 1800) % 1;
            ctx.strokeStyle = `rgba(255,255,255,${(1 - p) * 0.8})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            circle(x, y, 6 + p * 20);
            ctx.stroke();
          }
          ctx.fillStyle = isOpen?.[index] ? "#d2ff1c" : "#fff";
          ctx.strokeStyle = "#04060e";
          ctx.lineWidth = 2;
          ctx.beginPath();
          circle(x, y, active ? 6 : 4.5);
          ctx.fill();
          ctx.stroke();

          const name = exchanges[index].city;
          const bw = ctx.measureText(name).width + 20;
          const bh = size + 14;
          const spots: Point[] = [
            [x + 12, y - bh / 2],
            [x - bw - 12, y - bh / 2],
            [x - bw / 2, y - bh - 11],
            [x - bw / 2, y + 11],
          ];
          const free = ([left, top]: Point) =>
            left > 4 - cx && left + bw < cx - 4 && taken.every((t) => left > t[2] + 4 || left + bw < t[0] - 4 || top > t[3] + 4 || top + bh < t[1] - 4);
          const inView = ([left]: Point) => left > 4 - cx && left + bw < cx - 4;
          const covered = ([left, top]: Point) =>
            placed.filter(({ point: [px, py] }) => px > left - 6 && px < left + bw + 6 && py > top - 6 && py < top + bh + 6).length;
          // The first free spot that hides the fewest other exchanges.
          const spot = spots.filter(free).sort((a, b) => covered(a) - covered(b))[0] ?? (active ? (spots.find(inView) ?? spots[2]) : undefined);
          const pin: Pin = { index, x: x + cx, y: y + cy };
          if (!spot) return pin;
          const [left, top] = spot;
          taken.push([left, top, left + bw, top + bh]);
          ctx.fillStyle = active ? "#fff" : "rgba(4,6,14,.72)";
          ctx.beginPath();
          ctx.roundRect(left, top, bw, bh, bh / 2);
          ctx.fill();
          if (!active) {
            ctx.strokeStyle = "rgba(255,255,255,.28)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          ctx.fillStyle = active ? "#04060e" : "#fff";
          ctx.fillText(name, left + 10, top + bh / 2 + 1);
          return { ...pin, box: [left + cx, top + cy, left + bw + cx, top + bh + cy] };
        });
        ctx.restore();
      },
      destroy() {
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", release);
        el.removeEventListener("pointercancel", release);
        el.removeEventListener("pointerleave", leave);
      },
    };
  }, []);

  useCanvas(ref, create);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = KEYS[e.key];
    if (!step) return;
    e.preventDefault();
    const v = view.current;
    const [lon, lat] = v.target ?? [v.lon, v.lat];
    v.target = [lon + step[0], tiltLimit(lat + step[1])];
  };

  return (
    <canvas
      ref={ref}
      className={styles.globe}
      tabIndex={0}
      role="img"
      aria-label="Globe of major exchanges. Drag it or use the arrow keys to turn it. The city buttons list the same exchanges."
      onKeyDown={onKeyDown}
    />
  );
}
