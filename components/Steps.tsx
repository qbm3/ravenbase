import { steps } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import { AccountScreen, TradeScreen, WalletScreen } from "./AppScreen";
import { Button } from "./Button";
import styles from "./Steps.module.css";

const screens = [AccountScreen, WalletScreen, TradeScreen];

export function Steps() {
  return (
    <section id="get-started" className="section">
      <div className="wrap">
        <div className="head">
          <h2>
            Three steps between <br />
            you and the market
          </h2>
          <p>Register, deposit, then trade and invest.</p>
          <Button href={signUpHref}>Create account</Button>
        </div>
        <ol className={styles.steps}>
          {steps.map(({ title, text }, i) => {
            const Screen = screens[i];
            return (
              <li key={title}>
                <div className={styles.words}>
                  <span className="chip blue" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <Screen />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
