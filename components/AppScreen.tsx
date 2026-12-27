"use client";

import { useState } from "react";
import { NVIDIA_PRICE, nvidiaToday } from "@/lib/markets";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";
import { PriceChart } from "./PriceChart";
import { Tabs } from "./Tabs";
import styles from "./AppScreen.module.css";

// Drawings of app screens. The tabs and the chart work; the fields and buttons are pictures of the real app.

const forms = [
  { tab: "Log in", title: "Welcome back", fields: ["Email address", "Password"], note: "Forgot password?" },
  { tab: "Register", title: "Create your account", fields: ["First name", "Email address", "Password"] },
];

export function AccountScreen() {
  const [chosen, setChosen] = useState(1);
  const { tab, title, fields, note } = forms[chosen];
  return (
    <div className={styles.screen}>
      <Logo size={19} />
      <strong>{title}</strong>
      <Tabs label="Account" options={forms.map((f) => f.tab)} value={chosen} onChange={setChosen} className={styles.switch} />
      <div key={tab} role="img" aria-label={`The ${tab} form in the Ravenbase app`} className={styles.rows}>
        {fields.map((field) => (
          <span key={field} className={styles.field}>
            {field}
          </span>
        ))}
        {note && <small className={styles.note}>{note}</small>}
        <b className={styles.action}>{tab}</b>
      </div>
    </div>
  );
}

type Choice = { icon: IconName; name: string; note: string };
const wallet: { tab: string; title: string; action: string; choices: Choice[] }[] = [
  {
    tab: "Deposit",
    title: "Select deposit method",
    action: "Deposit funds",
    choices: [
      { icon: "card", name: "Card", note: "Debit or credit" },
      { icon: "bank", name: "Bank transfer", note: "From your bank" },
      { icon: "lock", name: "Crypto wallet", note: "BTC, ETH or USDT" },
    ],
  },
  {
    tab: "Withdraw",
    title: "Select where to send it",
    action: "Withdraw funds",
    choices: [
      { icon: "bank", name: "Bank account", note: "In your own name" },
      { icon: "card", name: "Card", note: "One you have used" },
      { icon: "lock", name: "Crypto wallet", note: "BTC, ETH or USDT" },
    ],
  },
  {
    tab: "Transfer",
    title: "Move between balances",
    action: "Transfer funds",
    choices: [
      { icon: "layers", name: "Main wallet", note: "Money ready to use" },
      { icon: "chart", name: "Trading", note: "For your own trades" },
      { icon: "swap", name: "Copy trading", note: "For traders you follow" },
    ],
  },
];

export function WalletScreen() {
  const [chosen, setChosen] = useState(0);
  const { tab, title, action, choices } = wallet[chosen];
  return (
    <div className={styles.screen}>
      <strong>{title}</strong>
      <Tabs label="Wallet" options={wallet.map((w) => w.tab)} value={chosen} onChange={setChosen} className={styles.switch} />
      <div key={tab} role="img" aria-label={`The ${tab} screen in the Ravenbase app: ${choices.map((c) => c.name).join(", ")}`} className={styles.rows}>
        {choices.map(({ icon, name, note }) => (
          <span key={name} className={styles.method}>
            <Icon name={icon} size={24} />
            <span>
              <strong>{name}</strong>
              <small>{note}</small>
            </span>
          </span>
        ))}
        <b className={styles.action}>{action}</b>
      </div>
    </div>
  );
}

export function TradeScreen() {
  const [marked, setMarked] = useState<number | null>(null);
  const price = marked === null ? NVIDIA_PRICE : nvidiaToday[marked].price;
  return (
    <div className={styles.screen}>
      <span className={styles.stock}>
        <span>
          <strong>NVDA</strong>
          <small>Nvidia</small>
        </span>
        <em>Overview</em>
      </span>
      <span className={`${styles.price} number`}>
        ${price.toFixed(2)}
        <small>+1.02 (+0.72%) today</small>
      </span>
      <PriceChart points={nvidiaToday} marked={marked} onMark={setMarked} label="Nvidia today, sample prices" full className={styles.chart} />
      <span className={styles.sides} aria-hidden="true">
        <b className={styles.action}>Buy</b>
        <b className={styles.field}>Sell</b>
      </span>
    </div>
  );
}
