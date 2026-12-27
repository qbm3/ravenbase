export function Bird({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 30) / 34} viewBox="0 0 34 30" aria-hidden="true" style={{ flex: "none" }}>
      <path d="M1 29L11 8C13 3.5 17 1 21 1C25.5 1 28 3.5 28.5 7L34 10.5L27 12.5C25 21 17 25 9 25.5Z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ size = 21 }: { size?: number }) {
  return (
    <span className="logo" style={{ fontSize: size }}>
      <Bird size={Math.round(size * 1.4)} />
      Ravenbase
    </span>
  );
}
