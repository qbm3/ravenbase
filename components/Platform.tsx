"use client";

import { useEffect, useRef, useState } from "react";
import { candles, project, type Block } from "@/lib/iso";
import { signUpHref } from "@/lib/site";
import { Button } from "./Button";
import { Icon, type IconName } from "./Icon";
import { Blocks } from "./Iso";
import styles from "./Platform.module.css";

const SIDE = 7.4;
const GAP = 5.2;

const plate = (): Block => ({ at: [0, 0, -0.3], size: [SIDE, SIDE, 0.3] });
const coins = (x: number, y: number, count: number): Block[] =>
  Array.from({ length: count }, (_, i) => ({ at: [x, y, i * 0.42], size: [1.3, 1.3, 0.34], tone: i === count - 1 ? "blue" : "dark" }));
const person = (x: number, y: number, tone: Block["tone"]): Block[] => [
  { at: [x, y, 0], size: [1.2, 1.2, 0.9], tone },
  { at: [x + 0.3, y + 0.3, 0.9], size: [0.6, 0.6, 0.6], tone },
];

// From the top of the stack to the bottom.
const parts: { name: string; text: string; icon: IconName; blocks: Block[] }[] = [
  { name: "Live trading", text: "Live prices in front of you and execution one click away.", icon: "chart", blocks: [plate(), ...candles().map((b): Block => ({ ...b, at: [b.at[0], b.at[1] + 2, b.at[2]] }))] },
  {
    name: "Wealth management",
    text: "A personalized plan for every financial goal.",
    icon: "steps",
    blocks: [plate(), ...coins(0.5, 5.4, 2), ...coins(2.1, 3.8, 4), ...coins(3.7, 2.2, 6), ...coins(5.3, 0.6, 8)],
  },
  {
    name: "Copy experts",
    text: "Find seasoned traders and repeat their trades in your account.",
    icon: "swap",
    blocks: [plate(), ...person(1, 1, "dark"), ...person(5.2, 1, "dark"), ...person(3.1, 3.1, "white"), ...person(1, 5.2, "dark"), ...person(5.2, 5.2, "dark")],
  },
];

const corners = [
  [0, SIDE],
  [SIDE, SIDE],
  [SIDE, 0],
];

export function Platform() {
  const [chosen, setChosen] = useState(0);
  const root = useRef<HTMLElement>(null);
  const [touched, setTouched] = useState(false);
  const choose = (i: number) => {
    setTouched(true);
    setChosen(i);
  };

  // While it is on screen the stack shows its layers in turn, until the visitor picks one.
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (entry.isIntersecting) timer = setInterval(() => setChosen((i) => (i + 1) % parts.length), 2800);
      },
      { threshold: 0.4 },
    );
    observer.observe(root.current!);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [touched]);

  return (
    <section ref={root} className="section">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.words}>
          <h2>Your trading platform for long-term wealth</h2>
          <ul>
            {parts.map(({ name, text, icon }, i) => (
              <li key={name}>
                <button type="button" aria-pressed={i === chosen} onClick={() => choose(i)} onPointerEnter={(e) => e.pointerType === "mouse" && choose(i)}>
                  <span>
                    <strong>{name}</strong>
                    {text}
                  </span>
                  <span className="chip">
                    <Icon name={icon} size={22} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Button href={signUpHref}>Get started</Button>
        </div>
        <svg className={styles.stack} viewBox="-7.4 -4.6 14.8 23.8" aria-hidden="true">
          {[...parts.keys()].reverse().map((i) => (
            <g key={i} transform={`translate(0 ${i * GAP + 1.1})`}>
              {/* Dotted lines tie each layer to the one above it. */}
              {i > 0 &&
                corners.map((c) => {
                  const [x, y] = project([...c, 0]);
                  return <path key={x} className={styles.tie} d={`M${x} ${y}V${y - GAP}`} vectorEffect="non-scaling-stroke" />;
                })}
              <g className={styles.layer} data-chosen={i === chosen || undefined} data-above={i < chosen || undefined}>
                <Blocks blocks={parts[i].blocks} />
              </g>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
