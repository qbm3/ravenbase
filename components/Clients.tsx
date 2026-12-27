"use client";

import { useState } from "react";
import { quotes } from "@/lib/content";
import { Tabs } from "./Tabs";
import { WingField } from "./WingField";
import styles from "./Clients.module.css";

const STAR = "M10 1l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L10 15l-5.6 3.2 1.3-6.3L1 7.6l6.3-.7z";

export function Clients() {
  const [chosen, setChosen] = useState(0);

  return (
    <section id="clients" className={styles.clients}>
      <WingField className={styles.field} center={0.42} inner={430} outer={1050} flat={1.35} />
      <div className={styles.words}>
        <h2>
          Client experiences <br />
          worth sharing
        </h2>
        <svg className={`${styles.stars} rise`} width="112" height="20" viewBox="0 0 112 20" fill="currentColor" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} transform={`translate(${i * 23} 0)`} d={STAR} />
          ))}
        </svg>
        {/* All quotes share one cell, so the section keeps its height when the quote changes. */}
        <div className={styles.quotes}>
          {quotes.map(({ role, text }, i) => (
            <figure key={role} data-chosen={i === chosen || undefined}>
              <blockquote>{text}</blockquote>
              <figcaption>
                <strong>[Client name]</strong>
                {role}
              </figcaption>
            </figure>
          ))}
        </div>
        <Tabs label="Client type" options={quotes.map((q) => q.role)} value={chosen} onChange={setChosen} className={styles.tabs} />
        <dl className={styles.figures}>
          <div>
            <dt>client rating</dt>
            <dd className="number">[4.9]</dd>
          </div>
          <div>
            <dt>clients worldwide</dt>
            <dd className="number">[15k+]</dd>
          </div>
        </dl>
      </div>
      <div className="horizon" aria-hidden="true" />
    </section>
  );
}
