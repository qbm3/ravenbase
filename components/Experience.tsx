import Image from "next/image";
import { plans } from "@/lib/content";
import duo from "@/public/images/duo.webp";
import styles from "./Experience.module.css";

const statement = "Trade global instruments with real-time charts and expert insight, on a platform that is fast and secure.".split(" ");

export function Experience() {
  return (
    <section id="about" className={`section ${styles.experience}`}>
      <div className="wrap">
        <h2 className={styles.title}>Experience trading the Ravenbase way</h2>
        {/* The words light up one after another as they scroll up the page. */}
        <p className={styles.statement}>
          {statement.map((word, i) => (
            <span key={i} style={{ "--i": i / statement.length } as React.CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </p>

        <div className={styles.pair}>
          <Image src={duo} alt="Two men in business clothes talking over a laptop" sizes="(max-width: 1000px) 95vw, 1000px" />
          <div role="img" aria-label="The Fund your wallet panel in the Ravenbase app" className={styles.fund}>
            <strong>Fund your wallet</strong>
            <span>Choose a plan and start trading</span>
            <ul>
              {plans.map(({ name, range }) => (
                <li key={name} data-current={name === "Classic" || undefined}>
                  {name}
                  <span className="number">{range}</span>
                </li>
              ))}
            </ul>
            <span className={`${styles.amount} number`}>$7,500.00</span>
            <span className={styles.confirm}>Fund account</span>
          </div>
        </div>

        <div className={styles.beliefs}>
          <div>
            <h3>Our values, your goals</h3>
            <p>
              Ravenbase is built on transparency, security and ease of use. We keep the platform simple, protect your investments to a high standard, and share the
              knowledge and tools behind good investment decisions. New features earn their place by helping you.
            </p>
          </div>
          <div>
            <h3>A mission to open up trading</h3>
            <p>
              Experienced investors know things that new traders take years to learn. Copy trading shares that experience by letting you study their trades and repeat
              them. We offer it on a transparent, secure and friendly platform, led by innovation, integrity, education and customer focus.
            </p>
          </div>
        </div>
        <div className={styles.operator}>
          <a href="#legal" className="button light">
            View certificates
          </a>
          <p>Ravenbase is a trading brand operated by [legal company name].</p>
        </div>
      </div>
    </section>
  );
}
