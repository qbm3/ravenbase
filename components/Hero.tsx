import { signUpHref } from "@/lib/site";
import { Dashboard } from "./Dashboard";
import { WingField } from "./WingField";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <WingField className={styles.field} center={0.36} inner={400} outer={1080} flat={1.18} />
      <div className={styles.words}>
        <h1>
          Build your wealth on <br />
          better trading insight
        </h1>
        <p>Ravenbase brings your wallet, investment plans, live market prices and professional traders to copy into one global platform.</p>
        <div className={styles.actions}>
          <a href={signUpHref} className="button">
            Start trading
          </a>
          <a href="#instruments" className="button ghost">
            Explore markets
          </a>
        </div>
      </div>
      <div className={styles.screen}>
        <Dashboard />
      </div>
      <div className="horizon" aria-hidden="true" />
    </section>
  );
}
