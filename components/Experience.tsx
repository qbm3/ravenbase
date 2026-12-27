import Image from "next/image";
import { plans } from "@/lib/content";
import duo from "@/public/images/duo.webp";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Bird } from "./Logo";
import { PixelEdge } from "./PixelEdge";
import styles from "./Experience.module.css";

const statement = "Trade global instruments with real-time charts and expert insight, on a platform that is fast and secure.".split(" ");

export function Experience() {
  return (
    <section id="about" className={`section ${styles.experience}`}>
      <PixelEdge side="top" color="#1f52ff" />
      <PixelEdge side="bottom" color="#1741d4" />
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
            <span className={styles.route}>
              <i>
                <Icon name="bank" size={26} />
              </i>
              <Icon name="swap" size={22} />
              <i>
                <Bird size={27} />
              </i>
            </span>
            <strong>Fund your wallet</strong>
            <span>Choose a plan and start trading</span>
            <span className={styles.choices}>
              {plans.map(({ name }) => (
                <em key={name} data-current={name === "Classic" || undefined}>
                  {name}
                </em>
              ))}
            </span>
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
        <Button href="#legal" light className={styles.certificates}>
          View certificates
        </Button>
      </div>
    </section>
  );
}
