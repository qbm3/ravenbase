import { instruments } from "@/lib/content";
import { Icon } from "./Icon";
import { Iso } from "./Iso";
import { SiteLink } from "./SiteLink";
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
              <SiteLink href={`/instruments#${image}`}>
                <h3>{name}</h3>
                <Iso drawing={image} className={styles.drawing} />
                <p>{text}</p>
                <span className={styles.action}>
                  <span className="chip">
                    <Icon name="arrow" size={18} />
                  </span>
                  {action}
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
