import Image from "next/image";
import { reasons } from "@/lib/content";
import woman from "@/public/images/woman.webp";
import { Icon } from "./Icon";
import styles from "./Why.module.css";

export function Why() {
  return (
    <section id="why" className="section">
      <div className="wrap">
        <div className={styles.top}>
          <div>
            <h2>
              Built for traders <br />
              who expect more
            </h2>
            <p>Oversight, speed, security and support in every account.</p>
          </div>
          <Image src={woman} alt="A woman reading market charts on a laptop" sizes="(max-width: 1000px) 95vw, 600px" />
        </div>
        <ul className={styles.reasons}>
          {reasons.map(({ icon, title, text, tags }) => (
            <li key={title}>
              <h3>{title}</h3>
              <div>
                <p>{text}</p>
                <ul className="tree">
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <span className="chip">
                <Icon name={icon} size={26} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
