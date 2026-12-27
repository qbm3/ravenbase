"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { plans } from "@/lib/content";
import { exchanges, getSession } from "@/lib/exchanges";
import { formatChange, INDEX_PRICE, indexHistory, moverLists } from "@/lib/markets";
import { useNow } from "@/lib/useNow";
import man from "@/public/images/man.webp";
import { Icon } from "./Icon";
import styles from "./HeroTiles.module.css";

const day = indexHistory[0].points;
const dayLine = `M${day.map((p, i) => `${((i / (day.length - 1)) * 520).toFixed(1)} ${(140 - p.height * 124).toFixed(1)}`).join("L")}`;
const equityLine = "M0 58L22 52L44 55L66 43L88 46L110 36L132 40L154 26L176 32L198 22L220 27L242 14L264 19L286 6";

const holdings = [
  { symbol: "BTC", name: "Bitcoin", value: "$41,919.81", change: "+0.97%" },
  { symbol: "AAPL", name: "Apple", value: "$21,431.54", change: "+0.95%" },
  { symbol: "XAU", name: "Gold", value: "$12,729.62", change: "+0.31%" },
  { symbol: "USDT", name: "Tether USD", value: "$8,129.39", change: "0.00%" },
];
const cities = ["New York", "London", "Lagos", "Tokyo", "Sydney"].map((city) => exchanges.find((e) => e.city === city)!);

function Row({ symbol, name, value, change }: { symbol: string; name: string; value: string; change: string }) {
  return (
    <li>
      <i>{symbol[0]}</i>
      <span>
        {symbol}
        <small>{name}</small>
      </span>
      <span>
        {value}
        <small className={change.startsWith("+") && change !== "+0.00%" ? "rise" : undefined}>{change}</small>
      </span>
    </li>
  );
}

function Wallet() {
  return (
    <>
      <div className={styles.dark}>
        <div className={styles.lead}>
          <div>
            <small>Total equity</small>
            <strong>$84,210.36</strong>
          </div>
          <svg viewBox="0 0 292 66" aria-hidden="true">
            <path d={equityLine} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="286" cy="6" r="4.5" fill="#d2ff1c" />
          </svg>
        </div>
        <ul className={styles.rows}>
          {holdings.map((h) => (
            <Row key={h.symbol} {...h} />
          ))}
        </ul>
      </div>
      <div className={styles.light}>
        <b>Deposit</b>
        <dl>
          <dt>Amount</dt>
          <dd className={styles.large}>$2,500.00</dd>
          <dt>From</dt>
          <dd>Bank transfer</dd>
        </dl>
        <span className={styles.fake}>Confirm deposit</span>
      </div>
    </>
  );
}

function Market() {
  return (
    <>
      <div className={styles.dark}>
        <div className={styles.lead}>
          <div>
            <small>S&amp;P 500</small>
            <strong>{INDEX_PRICE.toLocaleString("en-US", { minimumFractionDigits: 1 })}</strong>
          </div>
          <span className="rise">+0.54% today</span>
        </div>
        <svg className={styles.chart} viewBox="0 0 520 150" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hero-day" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1f52ff" stopOpacity=".8" />
              <stop offset="1" stopColor="#1f52ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${dayLine}V150H0Z`} fill="url(#hero-day)" />
          <path d={dayLine} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <ul className={styles.rows}>
          {moverLists[1].quotes.slice(0, 3).map((q) => (
            <Row key={q.symbol} symbol={q.symbol} name={q.name} value={q.price.toFixed(2)} change={formatChange(q.change)} />
          ))}
        </ul>
      </div>
      <div className={styles.light}>
        <b>Buy Apple</b>
        <dl>
          <dt>Shares</dt>
          <dd className={styles.large}>12</dd>
          <dt>Price</dt>
          <dd>$345.67</dd>
          <dt>Total</dt>
          <dd>$4,148.04</dd>
        </dl>
        <span className={styles.fake}>Place order</span>
      </div>
    </>
  );
}

function Copy() {
  return (
    <>
      <Image src={man} alt="" sizes="(max-width: 1000px) 90vw, 640px" className={styles.picture} preload />
      <div className={styles.light}>
        <b>Copy [Trader name]</b>
        <dl>
          <dt>Amount to copy with</dt>
          <dd className={styles.large}>$1,000.00</dd>
          <dt>Stop if I lose</dt>
          <dd>20%</dd>
        </dl>
        <span className={styles.fake}>Start copying</span>
      </div>
    </>
  );
}

function Plan() {
  return (
    <ul className={styles.plans}>
      {plans.map((plan) => (
        <li key={plan.name}>
          {plan.name}
          <small>{plan.range}</small>
        </li>
      ))}
    </ul>
  );
}

function World() {
  const now = useNow();
  return (
    <ul className={`${styles.dark} ${styles.world}`}>
      {cities.map((city) => {
        const session = now === null ? null : getSession(city, now);
        return (
          <li key={city.city} data-open={session?.open || undefined}>
            <span>
              {city.city}
              <small>{session?.status ?? "Checking hours"}</small>
            </span>
            <time>{session?.localTime ?? "--:--"}</time>
          </li>
        );
      })}
    </ul>
  );
}

const tiles: { name: string; label: string; body: ReactNode }[] = [
  { name: "Wallet", label: "A Ravenbase wallet with sample balances and a deposit form", body: <Wallet /> },
  { name: "Live market", label: "The S&P 500 chart with sample prices and an order to buy Apple shares", body: <Market /> },
  { name: "Copy trading", label: "A trader at a desk, and the settings for copying their trades", body: <Copy /> },
  { name: "Plans", label: "Four plans, from Standard to Elite", body: <Plan /> },
  { name: "World exchanges", label: "Opening hours of five exchanges, right now", body: <World /> },
];

/** How many places a tile stands from the center: -2, -1, 0, 1 or 2. */
const placeOf = (tile: number, current: number) => ((tile - current + tiles.length + 2) % tiles.length) - 2;

/**
 * Five views of the product, standing in steps with the current one in front. The line under the
 * current name times the change: when its animation ends, the next tile comes forward. With reduced
 * motion there is no such animation, so the tiles change only when asked.
 */
export function HeroTiles() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className={styles.show} data-paused={paused || !visible || undefined}>
      <div className={`${styles.steps} number`}>
        {tiles.map((tile, i) => {
          const place = placeOf(i, current);
          return (
            <div key={tile.name} className={styles.place} data-place={place} onClick={() => setCurrent(i)}>
              <div className={styles.tile} data-tile={i} role="img" aria-label={tile.label} aria-hidden={place !== 0}>
                <div className={styles.name}>
                  <span>{tile.name}</span>
                  <span>{tile.name}</span>
                </div>
                <div className={styles.body}>{tile.body}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.control}>
        <div className={`wrap ${styles.names}`}>
          <div role="group" aria-label="Show a part of the platform">
            {tiles.map((tile, i) => (
              <button key={tile.name} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
                <span>{tile.name}</span>
                {i === current && <i key={current} onAnimationEnd={() => setCurrent((i + 1) % tiles.length)} />}
              </button>
            ))}
          </div>
          <button type="button" className={styles.pause} aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused(!paused)}>
            <Icon name={paused ? "play" : "pause"} size={18} stroke={1.8} />
          </button>
        </div>
      </div>
    </div>
  );
}
