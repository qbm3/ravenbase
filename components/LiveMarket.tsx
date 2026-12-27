"use client";

import { useState, type PointerEvent } from "react";
import { formatChange, heat, indexHistory, INDEX_PRICE, moverLists } from "@/lib/markets";
import { Tabs } from "./Tabs";
import styles from "./LiveMarket.module.css";

const WIDTH = 1200;
const HEIGHT = 360;
/** The line stops short of the right edge, so the last price has room to stand out. */
const REACH = 0.97;
const YEAR = 3;

const top = (height: number) => 0.9 - height * 0.76;
const price = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function LiveMarket() {
  const [range, setRange] = useState(YEAR);
  const [hover, setHover] = useState<number | null>(null);
  const [list, setList] = useState(0);

  const { points } = indexHistory[range];
  const last = points.length - 1;
  const at = hover ?? last;
  const line = `M${points.map((p, i) => `${((i / last) * WIDTH * REACH).toFixed(1)} ${(top(p.height) * HEIGHT).toFixed(1)}`).join("L")}`;
  const left = `${(at / last) * REACH * 100}%`;

  const track = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const share = (e.clientX - box.left) / box.width / REACH;
    setHover(Math.max(0, Math.min(last, Math.round(share * last))));
  };

  return (
    <section id="markets" className="section">
      <div className="wrap">
        <div className="head">
          <h2>
            A clearer view <br />
            of a moving market
          </h2>
          <p>Monitor leading technology stocks, active movers and market heat without leaving your trading view.</p>
        </div>

        <div className={`${styles.chart} panel`}>
          <div className={styles.head}>
            <div>
              <h3 className={styles.index}>S&amp;P 500</h3>
              <strong className={`${styles.price} number`}>{price(hover === null ? INDEX_PRICE : points[at].price)}</strong>
              <span className={`${styles.today} rise`}>+39.8 (+0.54%) today</span>
            </div>
            <Tabs label="Time range" options={indexHistory.map((r) => r.label)} value={range} onChange={setRange} />
          </div>
          <div className={styles.plot} onPointerMove={track} onPointerDown={track} onPointerLeave={() => setHover(null)}>
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" role="img" aria-label={`S&P 500 over ${indexHistory[range].label}, sample data, from ${price(points[0].price)} to ${price(INDEX_PRICE)}`}>
              <defs>
                <linearGradient id="index-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1f52ff" stopOpacity=".85" />
                  <stop offset="1" stopColor="#1f52ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 90H1200M0 180H1200M0 270H1200" stroke="#fff" strokeOpacity=".12" vectorEffect="non-scaling-stroke" />
              <path d={`${line}V${HEIGHT}H0Z`} fill="url(#index-area)" />
              <path d={line} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="miter" vectorEffect="non-scaling-stroke" />
            </svg>
            {hover !== null && <i className={styles.hair} style={{ left }} />}
            <i className={styles.dot} style={{ left, top: `${top(points[at].height) * 100}%` }} />
          </div>
        </div>

        <div className={styles.pair}>
          <div className={styles.panel}>
            <h3>Ravenbase Live Market</h3>
            <p>US movers, leaders and trading activity. Sample prices.</p>
            <Tabs label="List" options={moverLists.map((l) => l.label)} value={list} onChange={setList} />
            <ul className={`${styles.movers} number`}>
              {moverLists[list].quotes.map((q) => (
                <li key={q.symbol}>
                  <i aria-hidden="true" className="chip">{q.symbol[0]}</i>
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
            <p>The brighter the blue, the bigger the rise. A gray tile fell.</p>
            <ul className={`${styles.heat} number`}>
              {heat.map(({ symbol, change, size }) => (
                <li key={symbol} data-size={size} data-fell={change < 0 || undefined} style={{ "--rise": Math.min(1, 0.12 + (Math.max(0, change) / 1.4) * 0.88) } as React.CSSProperties}>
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
