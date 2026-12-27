"use client";

import { useState } from "react";
import { clientFigures, quotes } from "@/lib/content";
import { Tabs } from "./Tabs";
import styles from "./Clients.module.css";

/** `bare` leaves out the heading, for pages that have their own. */
export function Clients({ bare = false }: { bare?: boolean }) {
  const [chosen, setChosen] = useState(0);

  return (
    <section id="clients" className="section">
      <div className={`wrap ${styles.words}`}>
        {!bare && (
          <div className={`head ${styles.top}`}>
            <h2>
              Client experiences <br />
              worth sharing
            </h2>
            <p>Sample reviews and figures.</p>
          </div>
        )}
        {/* All quotes share one cell, so the section keeps its height when the quote changes. */}
        <div className={styles.quotes}>
          {quotes.map(({ name, role, text }, i) => (
            <figure key={role} data-chosen={i === chosen || undefined}>
              <blockquote>{text}</blockquote>
              <figcaption>
                <strong>{name}</strong>
                {role}
              </figcaption>
            </figure>
          ))}
        </div>
        <Tabs label="Client type" options={quotes.map((q) => q.role)} value={chosen} onChange={setChosen} className={styles.tabs} />
        <dl className={styles.figures}>
          <div>
            <dt>Client rating</dt>
            <dd className="number">{clientFigures.rating}</dd>
          </div>
          <div>
            <dt>Clients worldwide</dt>
            <dd className="number">{clientFigures.clients}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
