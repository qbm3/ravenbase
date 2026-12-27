import Image from "next/image";
import { signUpHref } from "@/lib/site";
import man from "@/public/images/man.webp";
import { Button } from "./Button";
import { PixelEdge } from "./PixelEdge";
import styles from "./CopyTrading.module.css";

export function CopyTrading() {
  return (
    <section id="copy-trading" className={`section ${styles.copy}`}>
      <PixelEdge side="top" color="#1f52ff" />
      <PixelEdge side="bottom" color="#1233ab" />
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.words}>
          <h2>Let experienced traders lead the way</h2>
          <p>
            Select a strategy that fits your goals and tolerance for risk. Your account then copies each trade automatically, giving you a hands-off way to invest and
            more time for everything else.
          </p>
          <Button href={signUpHref} light>
            Find a trader to copy
          </Button>
        </div>
        <Image src={man} alt="A trader at a desk with several market screens" sizes="(max-width: 1000px) 95vw, 760px" className="unfold" />
        <ul className={styles.points}>
          <li>
            <strong>Advanced analysis</strong>
            Charts for every strategy
          </li>
          <li>
            <strong>Expert strategies</strong>
            Matched to your risk level
          </li>
        </ul>
      </div>
    </section>
  );
}
