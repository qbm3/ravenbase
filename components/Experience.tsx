import Image from "next/image";
import { plans } from "@/lib/content";
import duo from "@/public/images/duo.webp";
import { Icon } from "./Icon";
import { Bird } from "./Logo";
import styles from "./Experience.module.css";

export function Experience() {
  return (
    <section id="about" className={`section ${styles.experience}`}>
      <div className="wrap">
        <div className="split">
          <h2>
            Experience trading <br />
            the Ravenbase way
          </h2>
          <p>Trade global instruments with real-time charts and expert insight, on a platform that is fast and secure.</p>
        </div>
        <div className={styles.pair}>
          <Image src={duo} alt="Two men in business clothes talking over a laptop" sizes="(max-width: 1000px) 95vw, 930px" className="photo" />
          <div role="img" aria-label="The Fund your wallet panel in the Ravenbase app" className={`${styles.fund} glass`}>
            <span className={styles.route}>
              <i>
                <Icon name="bank" size={24} />
              </i>
              <Icon name="swap" size={20} />
              <i>
                <Bird size={24} />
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
            <a href="#legal" className="button ghost">
              View certificates
            </a>
            <p className={styles.operator}>Ravenbase is a trading brand operated by [legal company name].</p>
          </div>
          <div>
            <h3>A mission to open up trading</h3>
            <p>
              Experienced investors know things that new traders take years to learn. Copy trading shares that experience by letting you study their trades and repeat
              them. We offer it on a transparent, secure and friendly platform, led by innovation, integrity, education and customer focus.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
