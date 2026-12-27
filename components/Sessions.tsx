"use client";

import { useCallback, useMemo, useState } from "react";
import { exchanges, getSession, regions } from "@/lib/exchanges";
import { useNow } from "@/lib/useNow";
import { Globe } from "./Globe";
import { Tabs } from "./Tabs";
import styles from "./Sessions.module.css";

const LONDON = exchanges.findIndex((e) => e.city === "London");

export function Sessions() {
  const [selected, setSelected] = useState(LONDON);
  const now = useNow();
  const sessions = useMemo(() => (now === null ? null : exchanges.map((e) => getSession(e, now))), [now]);
  const region = exchanges[selected].region;
  const openCount = sessions?.filter((s) => s.open).length ?? 0;
  const select = useCallback((i: number) => setSelected(i), []);

  return (
    <section id="sessions" className="section">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.words}>
          <h2>
            The world’s markets <br />
            at a glance
          </h2>
          <p className={styles.intro}>Check which major exchanges are trading now and how long until the others open.</p>
          <Tabs label="Region" options={regions} value={region} onChange={(r) => select(exchanges.findIndex((e) => e.region === r))} className={styles.regions} />
          <div className={styles.hours}>
            <ul className={styles.list}>
              {exchanges.map((exchange, i) => {
                if (exchange.region !== region) return null;
                const session = sessions?.[i];
                return (
                  <li key={exchange.city}>
                    <button type="button" className={styles.city} aria-pressed={i === selected} onClick={() => select(i)}>
                      <span className={styles.name}>
                        <i data-open={session?.open || undefined} />
                        {exchange.city}
                        <time className="number">{session?.localTime ?? "--:--"}</time>
                      </span>
                      <span className={styles.detail}>
                        {exchange.venue}
                        <span>{session?.status ?? "Checking hours"}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className={styles.note}>
              {sessions && now !== null
                ? `${openCount} of ${exchanges.length} exchanges are open. It is ${new Date(now).toISOString().slice(11, 16)} UTC.`
                : `${exchanges.length} exchanges.`}{" "}
              Regular hours, without public holidays.
            </p>
          </div>
        </div>
        <figure className={styles.globe}>
          <Globe selected={selected} onSelect={select} open={sessions?.map((s) => s.open)} />
          <figcaption>Drag to turn the globe. Pick a city to see its hours. White land is in daylight.</figcaption>
        </figure>
      </div>
    </section>
  );
}
