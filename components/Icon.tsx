const paths = {
  shield: "M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM8.5 12l2.5 2.5 4.5-5",
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.5-4-10s1-7 4-10z",
  chat: "M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5",
  bolt: "M13 2L5 14h6l-1 8 8-12h-6z",
  bank: "M3 9l9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18",
  lock: "M6 11h12v10H6zM8 11V8a4 4 0 018 0v3M12 15v2",
  check: "M5 12.5l4.5 4.5L19 7.5",
  card: "M3 6h18v12H3zM3 10h18",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  steps: "M3 20h18M5 20v-5h5V20M10 15v-5h5v10M15 10V5h4v15",
  chart: "M3 17l5-6 4 3 8-9M15 5h5v5",
  news: "M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M8 9h5M8 13h5",
  bird: "M3 20L10 8c1.5-3 4-5 7-5 2.5 0 4 1.5 4.5 4M21.5 7L23 9l-3.5 1C18 16 13 18 8 18.5z",
  plus: "M12 5v14M5 12h14",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  arrow: "M4 12h15M13 6l6 6-6 6",
  layers: "M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5",
  swap: "M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7",
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 22, stroke = 1.6, className }: { name: IconName; size?: number; stroke?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" style={{ flex: "none" }}>
      <path d={paths[name]} />
    </svg>
  );
}
