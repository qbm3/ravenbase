import { steps } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import { PhoneScreen } from "./PhoneScreen";
import styles from "./Steps.module.css";

const screens = ["register", "deposit", "trade"] as const;

export function Steps() {
  return (
    <section id="get-started" className="section">
      <div className="wrap">
        <div className="split">
          <h2>
            Three steps between <br />
            you and the market
          </h2>
          <div className={styles.start}>
            <p>Register, deposit, then trade and invest.</p>
            <a href={signUpHref} className="button">
              Create account
            </a>
          </div>
        </div>
        <ol className={styles.steps}>
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <div className={styles.words}>
                <span className="number" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
              <PhoneScreen screen={screens[i]} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
