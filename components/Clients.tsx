"use client";

import { useState } from "react";
import { quotes } from "@/lib/content";
import { Tabs } from "./Tabs";
import styles from "./Clients.module.css";

export function Clients() {
  const [chosen, setChosen] = useState(0);

  return (
    <section id="clients" className="section">
      <div className={`wrap ${styles.words}`}>
        <h2>
          Client experiences <br />
          worth sharing
        </h2>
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
            <dt>Client rating</dt>
            <dd className="number">[4.9]</dd>
          </div>
          <div>
            <dt>Clients worldwide</dt>
            <dd className="number">[15k+]</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
