// Sample prices. Replace with a market data feed before launch.
export const ticker = [
  { name: "S&P 500", price: "7,427.9", change: "+39.8 (+0.54%)" },
  { name: "US 100", price: "27,978.4", change: "+65.4 (+0.23%)" },
  { name: "Gold", price: "3,637.035", change: "+11.400 (+0.31%)" },
  { name: "Bitcoin", price: "49,786", change: "+480 (+0.97%)" },
  { name: "Ethereum", price: "1,599.7", change: "+21.8 (+1.38%)" },
  { name: "EUR/USD", price: "1.07093", change: "+0.00372 (+0.35%)" },
  { name: "Apple", price: "345.67", change: "+3.24 (+0.95%)" },
  { name: "Tesla", price: "393.52", change: "−0.50 (−0.13%)" },
  { name: "Nvidia", price: "141.83", change: "+1.02 (+0.72%)" },
];

export type Quote = { symbol: string; name: string; price: number; change: number };

const active: Quote[] = [
  { symbol: "NVDA", name: "Nvidia", price: 141.83, change: 0.72 },
  { symbol: "ANT", name: "Anthropic", price: 157.05, change: 2.71 },
  { symbol: "IREN", name: "IREN Limited", price: 13.74, change: 8.62 },
  { symbol: "USAR", name: "USA Rare Earth", price: 6.1, change: 4.73 },
  { symbol: "SNDK", name: "Sandisk", price: 87.46, change: 0.17 },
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
  { symbol: "SNDK", change: 0.17, size: "small" },
];

export const formatChange = (n: number) => `${n < 0 ? "−" : "+"}${Math.abs(n).toFixed(2)}%`;

export const INDEX_PRICE = 7427.9;
const POINTS = 64;
// How far the index moved over each range, as a share of today's price.
const RANGES = [
  { label: "1D", span: 0.009 },
  { label: "1M", span: 0.034 },
  { label: "3M", span: 0.08 },
  { label: "1Y", span: 0.19 },
  { label: "5Y", span: 0.62 },
];

/** Sample index history: the same seed always gives the same line, on the server and in the browser. */
export const indexHistory = RANGES.map(({ label, span }, r) => {
  let seed = 9173 + r * 611;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  random(); random(); random();
  let value = 0;
  const walk = Array.from({ length: POINTS }, () => (value += (random() - 0.42) * 2));
  const low = Math.min(...walk);
  const reach = Math.max(...walk) - low;
  const last = walk[POINTS - 1];
  return {
    label,
    points: walk.map((v) => ({
      height: (v - low) / reach, // 0 at the lowest point of the range, 1 at the highest
      price: INDEX_PRICE * (1 - (span * (last - v)) / reach),
    })),
  };
});
