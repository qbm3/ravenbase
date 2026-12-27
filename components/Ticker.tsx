import styles from "./Ticker.module.css";

// Any symbol from tradingview.com works here, written as EXCHANGE:SYMBOL.
const symbols = [
  { proName: "FOREXCOM:SPXUSD", title: "S&P 500" },
  { proName: "FOREXCOM:NSXUSD", title: "US 100" },
  { proName: "FOREXCOM:DJI", title: "US 30" },
  { proName: "CMCMARKETS:GOLD", title: "Gold" },
  { proName: "BITSTAMP:BTCUSD", title: "Bitcoin" },
  { proName: "BITSTAMP:ETHUSD", title: "Ethereum" },
  { proName: "FX:EURUSD", title: "EUR/USD" },
  { proName: "NASDAQ:AAPL", title: "Apple" },
  { proName: "NASDAQ:NVDA", title: "Nvidia" },
  { proName: "NASDAQ:TSLA", title: "Tesla" },
];

const settings = { symbols, showSymbolLogo: true, isTransparent: true, displayMode: "regular", colorTheme: "dark", width: "100%", height: 46 };

/**
 * Live prices from TradingView. This is the frame that TradingView's own embed script creates,
 * written straight into the page, so there is no script that has to run first.
 */
const src = `https://www.tradingview-widget.com/embed-widget/ticker-tape/?locale=en#${encodeURIComponent(JSON.stringify(settings))}`;

export function Ticker() {
  return (
    <div role="region" aria-label="Live market prices" className={styles.ticker}>
      <a href="https://www.tradingview.com/markets/" target="_blank" rel="noopener nofollow">
        Live prices by TradingView
      </a>
      <iframe src={src} title="Live prices from TradingView" />
    </div>
  );
}
