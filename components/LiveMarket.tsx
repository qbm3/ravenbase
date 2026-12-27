"use client";

import { useState } from "react";
import { formatChange, heat, heatStep, indexHistory, INDEX_PRICE, moverLists } from "@/lib/markets";
import { logos } from "@/lib/logos";
import { PriceChart } from "./PriceChart";
import { Tabs } from "./Tabs";
import styles from "./LiveMarket.module.css";

const YEAR = 3;

const price = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** `bare` leaves out the heading, for pages that have their own. */
export function LiveMarket({ bare = false }: { bare?: boolean }) {
  const [range, setRange] = useState(YEAR);
  const [hover, setHover] = useState<number | null>(null);
  const [list, setList] = useState(0);

  const { points } = indexHistory[range];
  return (
    <section id="markets" className="section">
      <div className="wrap">
        {!bare && (
          <div className="head">
            <h2>
              A clearer view <br />
              of a moving market
            </h2>
            <p>Monitor leading technology stocks, active movers and market heat without leaving your trading view.</p>
          </div>
        )}

        <div className={`${styles.chart} panel`}>
          <div className={styles.head}>
            <div>
              <h3 className={styles.index}>S&amp;P 500</h3>
              <strong className={`${styles.price} number`}>{price(hover === null ? INDEX_PRICE : points[hover].price)}</strong>
              <span className={`${styles.today} rise`}>+39.8 (+0.54%) today</span>
            </div>
            <Tabs label="Time range" options={indexHistory.map((r) => r.label)} value={range} onChange={setRange} />
          </div>
          <PriceChart
            points={points}
            marked={hover}
            onMark={setHover}
            label={`S&P 500 over ${indexHistory[range].label}, sample data, from ${price(points[0].price)} to ${price(INDEX_PRICE)}`}
          />
        </div>

        <div className={styles.pair}>
          <div className={styles.panel}>
            <h3>Ravenbase Live Market</h3>
            <p>US movers, leaders and trading activity. Sample prices.</p>
            <Tabs label="List" options={moverLists.map((l) => l.label)} value={list} onChange={setList} />
            <ul className={`${styles.movers} number`}>
              {moverLists[list].quotes.map((q) => (
                <li key={q.symbol}>
                  <svg viewBox="-9 -9 42 42" aria-hidden="true">
                    {logos[q.symbol].map(([path, color]) => (
                      <path key={color} d={path} fill={color} />
                    ))}
                  </svg>
                  <span>
                    <strong>{q.symbol}</strong>
                    <small>{q.name}</small>
                  </span>
                  <span>{q.price.toFixed(2)}</span>
                  <span className={q.change > 0 ? "rise" : undefined}>{formatChange(q.change)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.panel}>
            <h3>Market heat today</h3>
            <p>Green rose, red fell. The darker the shade, the bigger the move.</p>
            <ul className={`${styles.heat} number`}>
              {heat.map(({ symbol, change, size }, i) => (
                <li key={symbol} data-size={size} data-step={heatStep(change)} style={{ "--i": i } as React.CSSProperties}>
                  {symbol}
                  <span>{formatChange(change)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
