import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";
import styles from "./AppScreen.module.css";

const methods: { icon: IconName; name: string; note: string }[] = [
  { icon: "card", name: "Card", note: "Debit or credit" },
  { icon: "bank", name: "Bank transfer", note: "From your bank account" },
  { icon: "lock", name: "Crypto wallet", note: "BTC, ETH or USDT" },
];

const line = "M0 92L18 84 36 90 54 70 72 76 90 58 108 66 126 44 144 52 162 30 180 38 200 18 220 24";

const turn = (i: number) => ({ "--turn": i }) as CSSProperties;

const screens: Record<"register" | "deposit" | "trade", { label: string; content: ReactNode }> = {
  register: {
    label: "The register screen in the Ravenbase app",
    content: (
      <>
        <Logo size={19} />
        <strong>Create your account</strong>
        <span className={styles.switch}>
          <span>Log in</span>
          <b>Register</b>
        </span>
        <span className={styles.field} style={turn(0)}>First name</span>
        <span className={styles.field} style={turn(1)}>Email address</span>
        <span className={styles.field} style={turn(2)}>Password</span>
        <b className={styles.action}>Register</b>
      </>
    ),
  },
  deposit: {
    label: "The deposit screen in the Ravenbase app",
    content: (
      <>
        <strong>Select deposit method</strong>
        <span className={styles.switch}>
          <b>Deposit</b>
          <span>Withdraw</span>
          <span>Transfer</span>
        </span>
        {methods.map(({ icon, name, note }, i) => (
          <span key={name} className={styles.method} style={turn(i)}>
            <Icon name={icon} size={24} />
            <span>
              <strong>{name}</strong>
              <small>{note}</small>
            </span>
          </span>
        ))}
        <b className={styles.action}>Deposit funds</b>
      </>
    ),
  },
  trade: {
    label: "The trade screen for Nvidia in the Ravenbase app, with sample prices",
    content: (
      <>
        <span className={styles.stock}>
          <span>
            <strong>NVDA</strong>
            <small>Nvidia</small>
          </span>
          <em>Overview</em>
        </span>
        <span className={`${styles.price} number`}>
          $141.83
          <small>+1.02 (+0.72%) today</small>
        </span>
        <span className={styles.chart}>
          <svg viewBox="0 0 220 110" preserveAspectRatio="none" aria-hidden="true">
            <path d={`${line}V110H0Z`} fill="#1f52ff" fillOpacity=".55" />
            <path d={line} fill="none" stroke="#fff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
        <span className={styles.sides}>
          <b className={styles.action}>Buy</b>
          <b className={styles.field}>Sell</b>
        </span>
      </>
    ),
  },
};

/**
 * A drawing of an app screen, not a working one. Each has one small, slow movement: the cursor
 * goes down the form, the choice moves between deposit methods, and a light follows the price.
 */
export function AppScreen({ screen }: { screen: keyof typeof screens }) {
  const { label, content } = screens[screen];
  return (
    <div role="img" aria-label={label} className={styles.screen} data-screen={screen}>
      {content}
    </div>
  );
}
