"use client";

import Image from "next/image";
import { useState } from "react";
import { clientFigures, quotes } from "@/lib/content";
import client1 from "@/public/images/client-1.webp";
import client2 from "@/public/images/client-2.webp";
import client3 from "@/public/images/client-3.webp";
import { Tabs } from "./Tabs";
import styles from "./Clients.module.css";

/** In the order of the quotes. */
const portraits = [client1, client2, client3];

/**
 * Off the site until the client quotes and portraits are approved. README says how to bring it back.
 * `bare` leaves out the heading, for pages that have their own.
 */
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
                <Image src={portraits[i]} alt="" width={50} height={50} />
                <span>
                  <strong>{name}</strong>
                  {role}
                </span>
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
