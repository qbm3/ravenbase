import Image from "next/image";
import { trust } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import candles from "@/public/images/candles.webp";
import copy from "@/public/images/copy.webp";
import wealth from "@/public/images/wealth.webp";
import { Icon } from "./Icon";
import styles from "./Platform.module.css";

export function Platform() {
  return (
    <section className={`section ${styles.platform}`}>
      <div className="wrap">
        <ul className={styles.trust}>
          {trust.map(({ icon, text }) => (
            <li key={text}>
              <Icon name={icon} size={30} stroke={1.5} />
              {text}
            </li>
          ))}
        </ul>
        <div className="split">
          <h2>
            Your trading platform <br />
            for long-term wealth
          </h2>
          <div>
            <a href={signUpHref} className="button">
              Get started
            </a>
          </div>
        </div>
        <div className={styles.grid}>
          <article className={styles.live}>
            <h3>Live trading</h3>
            <p>Live prices in front of you and execution one click away.</p>
            <Image src={candles} alt="" sizes="(max-width: 1000px) 75vw, 480px" />
          </article>
          <article className={styles.wealth}>
            <h3>Wealth management</h3>
            <p>A personalized plan for every financial goal.</p>
            <Image src={wealth} alt="" sizes="(max-width: 1000px) 65vw, 280px" />
          </article>
          <article className={styles.copy}>
            <h3>Copy experts</h3>
            <p>Find seasoned traders and repeat their trades in your account.</p>
            <Image src={copy} alt="" sizes="(max-width: 1000px) 50vw, 210px" />
          </article>
        </div>
      </div>
    </section>
  );
}
