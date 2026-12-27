"use client";

import { useState, type PointerEvent } from "react";
import { formatChange, heat, heatStep, indexHistory, INDEX_PRICE, moverLists } from "@/lib/markets";
import { logos } from "@/lib/logos";
import { Tabs } from "./Tabs";
import styles from "./LiveMarket.module.css";

const WIDTH = 1200;
const HEIGHT = 360;
/** The line stops short of the right edge, so the last price has room to stand out. */
const REACH = 0.94;
const YEAR = 3;

const top = (height: number) => 0.8 - height * 0.6;
const price = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** A smooth line through every point. */
const curve = (p: [number, number][]) =>
  p.slice(1).reduce((path, [x, y], i) => {
    const [x0, y0] = p[i];
    const before = p[i - 1] ?? p[i];
    const after = p[i + 2] ?? p[i + 1];
    const handles = [x0 + (x - before[0]) / 6, y0 + (y - before[1]) / 6, x - (after[0] - x0) / 6, y - (after[1] - y0) / 6];
    return `${path}C${[...handles, x, y].map((n) => n.toFixed(1)).join(" ")}`;
  }, `M${p[0].map((n) => n.toFixed(1)).join(" ")}`);

/** `bare` leaves out the heading, for pages that have their own. */
export function LiveMarket({ bare = false }: { bare?: boolean }) {
  const [range, setRange] = useState(YEAR);
  const [hover, setHover] = useState<number | null>(null);
  const [list, setList] = useState(0);

  const { points } = indexHistory[range];
  const last = points.length - 1;
  const at = hover ?? last;
  const line = curve(points.map((p, i) => [(i / last) * WIDTH * REACH, top(p.height) * HEIGHT]));
  const left = `${(at / last) * REACH * 100}%`;
  const level = `${top(points[at].height) * 100}%`;

  const track = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const share = (e.clientX - box.left) / box.width / REACH;
    setHover(Math.max(0, Math.min(last, Math.round(share * last))));
  };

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
              <strong className={`${styles.price} number`}>{price(hover === null ? INDEX_PRICE : points[at].price)}</strong>
              <span className={`${styles.today} rise`}>+39.8 (+0.54%) today</span>
            </div>
            <Tabs label="Time range" options={indexHistory.map((r) => r.label)} value={range} onChange={setRange} />
          </div>
          <div className={styles.plot} onPointerMove={track} onPointerDown={track} onPointerLeave={() => setHover(null)}>
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" role="img" aria-label={`S&P 500 over ${indexHistory[range].label}, sample data, from ${price(points[0].price)} to ${price(INDEX_PRICE)}`}>
              <defs>
                <linearGradient id="index-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1f52ff" stopOpacity=".34" />
                  <stop offset="1" stopColor="#1f52ff" stopOpacity=".04" />
                </linearGradient>
              </defs>
              <path d={`${line}V${HEIGHT}H0Z`} fill="url(#index-area)" />
              <path d={line} fill="none" stroke="#5f84ff" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {/* The level of the marked price, and the band under it. */}
            <i className={styles.level} style={{ top: level }} />
            <i className={styles.band} style={{ left, top: level }} />
            <i className={styles.dot} style={{ left, top: level }} />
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
