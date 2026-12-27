import Image from "next/image";
import { reasons } from "@/lib/content";
import woman from "@/public/images/woman.webp";
import { Icon } from "./Icon";
import styles from "./Why.module.css";

export function Why() {
  return (
    <section id="why" className={`section ${styles.why}`}>
      <div className={`wrap ${styles.layout}`}>
        <Image src={woman} alt="A woman reading market charts on a laptop" sizes="(max-width: 1000px) 95vw, 1300px" className="photo" />
        <div>
          <h2>
            Built for traders <br />
            who expect more
          </h2>
          <p className={styles.intro}>Oversight, speed, security and support in every account.</p>
          <ul>
            {reasons.map(({ icon, title, text, tags }) => (
              <li key={title}>
                <Icon name={icon} size={30} stroke={1.5} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className={styles.tags}>
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
