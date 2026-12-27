"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./Tabs.module.css";

type Props = { label: string; options: readonly string[]; value: number; onChange: (index: number) => void; className?: string };

/**
 * A row of toggle pills. The white pill is a second copy of the row, clipped to the chosen
 * option, so its fill and its text color move together.
 */
export function Tabs({ label, options, value, onChange, className = "" }: Props) {
  const row = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = row.current;
    if (!el) return;
    const place = () => {
      const button = el.children[value] as HTMLElement | undefined;
      if (!button || !copy.current) return;
      const right = el.offsetWidth - button.offsetLeft - button.offsetWidth;
      const bottom = el.offsetHeight - button.offsetTop - button.offsetHeight;
      copy.current.style.clipPath = `inset(${button.offsetTop}px ${right}px ${bottom}px ${button.offsetLeft}px round 40px)`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className={`${styles.tabs} ${className}`}>
      <div ref={row} role="group" aria-label={label} className={styles.row}>
        {options.map((option, i) => (
          <button key={option} type="button" className={styles.tab} aria-pressed={i === value} onClick={() => onChange(i)}>
            {option}
          </button>
        ))}
      </div>
      <div ref={copy} aria-hidden="true" className={`${styles.row} ${styles.chosen}`}>
        {options.map((option) => (
          <span key={option} className={styles.tab}>
            {option}
          </span>
        ))}
      </div>
    </div>
  );
}
