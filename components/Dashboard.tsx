import { Bird } from "./Logo";
import styles from "./Dashboard.module.css";

const menu = [
  { title: "Main menu", items: ["Funding", "Unified trading", "Deposit", "Withdraw"] },
  { title: "Activity", items: ["Orders", "History", "Analytics"] },
  { title: "Account", items: ["Profile", "Sub-accounts", "API"] },
];

const assets = [
  { symbol: "BTC", name: "Bitcoin", balance: "0.8420", value: "$41,919.81", change: "+0.97%" },
  { symbol: "AAPL", name: "Apple", balance: "62.0000", value: "$21,431.54", change: "+0.95%" },
  { symbol: "XAU", name: "Gold", balance: "3.5000", value: "$12,729.62", change: "+0.31%" },
  { symbol: "USDT", name: "Tether USD", balance: "8,129.39", value: "$8,129.39", change: "0.00%" },
];

const line = "M0 118L40 106L80 112L120 88L160 94L200 74L240 82L280 54L320 66L360 46L400 56L440 30L480 40L520 12";

/** A picture of the app's funding page with sample data, not a working screen. */
export function Dashboard() {
  return (
    <div role="img" aria-label="The Ravenbase funding page with sample balances" className={`${styles.window} glass number`}>
      <div className={styles.top}>
        <span className="logo" style={{ fontSize: 18 }}>
          <Bird size={24} />
          Ravenbase
        </span>
        <span>Markets</span>
        <span>Trade</span>
        <span>Derivatives</span>
        <span>More</span>
      </div>
      <div className={styles.body}>
        <div className={`${styles.panel} ${styles.side}`}>
          {menu.map(({ title, items }) => (
            <div key={title}>
              <small>{title}</small>
              {items.map((item) => (
                <span key={item} data-current={item === "Funding" || undefined}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.main}>
          <div className={`${styles.panel} ${styles.equity}`}>
            <div>
              Total equity
              <strong>84,210.36</strong>
              <small>USD, funding account</small>
            </div>
            <svg viewBox="0 0 520 130" aria-hidden="true">
              <defs>
                <linearGradient id="equity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1f52ff" stopOpacity=".8" />
                  <stop offset="1" stopColor="#1f52ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${line}V130H0Z`} fill="url(#equity)" />
              <path d={line} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="520" cy="12" r="6" fill="#d2ff1c" />
            </svg>
          </div>
          <div className={styles.panel}>
            <div className={`${styles.row} ${styles.head}`}>
              <span>Assets</span>
              <span>Balance</span>
              <span>Value</span>
              <span>Today</span>
            </div>
            {assets.map((a) => (
              <div key={a.symbol} className={styles.row}>
                <span className={styles.asset}>
                  <i>{a.symbol[0]}</i>
                  <span>
                    {a.symbol}
                    <small>{a.name}</small>
                  </span>
                </span>
                <span>{a.balance}</span>
                <span>{a.value}</span>
                <span className={a.change.startsWith("+") ? "rise" : undefined}>{a.change}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
