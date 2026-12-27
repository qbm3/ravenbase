import { trust } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import { Icon } from "./Icon";
import { Streaks } from "./Streaks";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <Streaks className={styles.streaks} />
      <div className={styles.words}>
        <h1>
          Build your wealth on <br />
          better trading insight
        </h1>
        <p>Your wallet, investment plans, live prices and professional traders to copy, in one global platform.</p>
        <div className="buttons">
          <a href={signUpHref} className="button">
            Start trading
          </a>
          <a href="#instruments" className="button light">
            Explore markets
          </a>
        </div>
      </div>
      <ul className={styles.trust}>
        {trust.map(({ icon, text }) => (
          <li key={text}>
            <span className="chip">
              <Icon name={icon} size={18} />
            </span>
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
