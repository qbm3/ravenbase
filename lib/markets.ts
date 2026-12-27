// Sample prices for the market sections. The ticker at the top is live, see components/Ticker.tsx. Replace with a market data feed before launch.
export type Quote = { symbol: string; name: string; price: number; change: number };

// A new company here also needs its logo in lib/logos.ts.
const active: Quote[] = [
  { symbol: "NVDA", name: "Nvidia", price: 141.83, change: 0.72 },
  { symbol: "ANT", name: "Anthropic", price: 157.05, change: 2.71 },
  { symbol: "TSLA", name: "Tesla", price: 412.36, change: -0.13 },
  { symbol: "AVGO", name: "Broadcom", price: 352.18, change: -0.32 },
  { symbol: "NFLX", name: "Netflix", price: 96.52, change: 1.3 },
];
const leaders: Quote[] = [
  { symbol: "AAPL", name: "Apple", price: 345.67, change: 0.95 },
  { symbol: "MSFT", name: "Microsoft", price: 466.63, change: 1.4 },
  { symbol: "GOOGL", name: "Alphabet", price: 292.91, change: 1.21 },
  { symbol: "META", name: "Meta", price: 736.89, change: 0.91 },
  { symbol: "AMZN", name: "Amazon", price: 274.21, change: 0.35 },
];
const gainers = [...active, ...leaders].sort((a, b) => b.change - a.change).slice(0, 5);

export const moverLists = [
  { label: "Active", quotes: active },
  { label: "Leaders", quotes: leaders },
  { label: "Gainers", quotes: gainers },
];

export const heat: { symbol: string; change: number; size: "large" | "medium" | "small" }[] = [
  { symbol: "NVDA", change: 0.72, size: "large" },
  { symbol: "AAPL", change: 0.95, size: "large" },
  { symbol: "MSFT", change: 1.4, size: "medium" },
  { symbol: "GOOGL", change: 1.21, size: "medium" },
  { symbol: "META", change: 0.91, size: "small" },
  { symbol: "AMZN", change: 0.35, size: "small" },
  { symbol: "TSLA", change: -0.13, size: "small" },
  { symbol: "AVGO", change: -0.32, size: "small" },
  { symbol: "AMD", change: -1.34, size: "small" },
  { symbol: "MU", change: -1.41, size: "small" },
  { symbol: "INTC", change: -1.6, size: "small" },
  { symbol: "NFLX", change: 1.3, size: "small" },
];

/** The step on TradingView's heat map color scale: -3 is the darkest red, 0 is gray, 3 is the darkest green. */
export const heatStep = (change: number) => Math.max(-3, Math.min(3, Math.round(change * 2)));

export const formatChange = (n: number) => `${n < 0 ? "−" : "+"}${Math.abs(n).toFixed(2)}%`;

export const INDEX_PRICE = 7427.9;
const POINTS = 64;
/** How many neighbors each point is averaged with. Higher makes a calmer line. */
const CALM = 1.7;
// How far the index moved over each range, as a share of today's price.
const RANGES = [
  { label: "1D", span: 0.009 },
  { label: "1M", span: 0.034 },
  { label: "3M", span: 0.08 },
  { label: "1Y", span: 0.19 },
  { label: "5Y", span: 0.62 },
];

export type Point = { height: number; price: number };

/** A sample price line that ends at `price`: the same seed always gives the same line, on the server and in the browser. */
const history = (seed: number, span: number, price: number): Point[] => {
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  random(); random(); random();
  let value = 0;
  const walk = Array.from({ length: POINTS }, () => (value += (random() - 0.42) * 2));
  const calm = walk.map((_, i) => {
    let sum = 0;
    let weights = 0;
    for (let k = -4; k <= 4; k++) {
      const weight = Math.exp(-((k / CALM) ** 2));
      sum += walk[Math.max(0, Math.min(POINTS - 1, i + k))] * weight;
      weights += weight;
    }
    return sum / weights;
  });
  const low = Math.min(...calm);
  const reach = Math.max(...calm) - low;
  const last = calm[POINTS - 1];
  return calm.map((v) => ({
    height: (v - low) / reach, // 0 at the lowest point of the range, 1 at the highest
    price: price * (1 - (span * (last - v)) / reach),
  }));
};

export const indexHistory = RANGES.map(({ label, span }, r) => ({ label, points: history(9173 + r * 611, span, INDEX_PRICE) }));

/** Nvidia today, for the trade screen in the three steps. */
export const NVIDIA_PRICE = active[0].price;
export const nvidiaToday = history(5021, 0.011, NVIDIA_PRICE);
