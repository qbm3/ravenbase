import { ticker } from "@/lib/markets";
import styles from "./Ticker.module.css";

function Prices({ hidden }: { hidden?: boolean }) {
  return (
    <ul className={styles.list} aria-hidden={hidden}>
      {ticker.map(({ name, price, change }) => (
        <li key={name}>
          <strong>{name}</strong> <span>{price}</span> <span className={change.startsWith("+") ? "rise" : undefined}>{change}</span>
        </li>
      ))}
    </ul>
  );
}

export function Ticker() {
  return (
    <div role="region" aria-label="Sample market prices" className={`${styles.ticker} number`}>
      <div className={styles.track}>
        <Prices />
        <Prices hidden />
      </div>
    </div>
  );
}
