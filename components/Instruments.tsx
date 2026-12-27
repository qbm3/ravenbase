import { instruments } from "@/lib/content";
import { drawings } from "@/lib/iso";
import { signUpHref } from "@/lib/site";
import { Icon } from "./Icon";
import { Iso } from "./Iso";
import styles from "./Instruments.module.css";

export function Instruments() {
  return (
    <section id="instruments" className="section">
      <div className="wrap">
        <div className="head">
          <h2>
            More markets to trade, <br />
            more ways to diversify
          </h2>
        </div>
        <ul className={styles.grid}>
          {instruments.map(({ name, image, text, action }) => (
            <li key={name}>
              <a href={signUpHref}>
                <h3>{name}</h3>
                <Iso blocks={drawings[image]} className={styles.drawing} />
                <p>{text}</p>
                <span className={styles.action}>
                  <span className="chip">
                    <Icon name="arrow" size={18} />
                  </span>
                  {action}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
