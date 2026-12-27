import Image from "next/image";
import { reasons } from "@/lib/content";
import woman from "@/public/images/woman.webp";
import { Rows } from "./Rows";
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
          <Image src={woman} alt="A woman reading market charts on a laptop" sizes="(max-width: 1000px) 95vw, 600px" className="unfold" />
        </div>
        <Rows items={reasons} />
      </div>
    </section>
  );
}
