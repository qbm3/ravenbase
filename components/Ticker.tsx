import styles from "./Ticker.module.css";

// Any symbol from tradingview.com works here, written as EXCHANGE:SYMBOL.
const symbols = [
  "FOREXCOM:SPXUSD",
  "FOREXCOM:NSXUSD",
  "FOREXCOM:DJI",
  "CMCMARKETS:GOLD",
  "BITSTAMP:BTCUSD",
  "BITSTAMP:ETHUSD",
  "FX:EURUSD",
  "NASDAQ:AAPL",
  "NASDAQ:NVDA",
  "NASDAQ:TSLA",
];

/** Live prices from TradingView's Ticker Tape widget. The link inside shows only until the widget loads. */
export function Ticker() {
  return (
    <div role="region" aria-label="Live market prices" className={styles.ticker}>
      <script async type="module" src="https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js" />
      <tv-ticker-tape symbols={symbols.join(",")} item-size="compact" hide-chart="" theme="dark" transparent="">
        <a href="https://www.tradingview.com/markets/" target="_blank" rel="noopener nofollow">
          Live prices by TradingView
        </a>
      </tv-ticker-tape>
    </div>
  );
}
