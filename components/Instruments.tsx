import Image from "next/image";
import { instruments } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import bell from "@/public/images/bell.webp";
import etf from "@/public/images/etf.webp";
import metals from "@/public/images/metals.webp";
import pillars from "@/public/images/pillars.webp";
import shield from "@/public/images/shield.webp";
import stocks from "@/public/images/stocks.webp";
import styles from "./Instruments.module.css";

const art = { stocks, metals, etf, bell, shield, pillars };

export function Instruments() {
  return (
    <section id="instruments" className={`section ${styles.instruments}`}>
      <div className="wrap">
        <h2>
          More markets to trade, <br />
          more ways to diversify
        </h2>
        <div className={styles.grid}>
          {instruments.map(({ name, image, text, action }) => (
            <article key={name} data-tile={name}>
              <h3>{name}</h3>
              <p>{text}</p>
              <Image src={art[image]} alt="" sizes="360px" />
              <a href={signUpHref}>{action}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
