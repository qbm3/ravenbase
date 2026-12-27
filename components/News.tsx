import Image from "next/image";
import { leadStories, stories } from "@/lib/content";
import phone from "@/public/images/phone.webp";
import tablet from "@/public/images/tablet.webp";
import styles from "./News.module.css";

const photos: Record<string, typeof phone> = { phone, tablet };

export function News() {
  return (
    <section id="news" className="section">
      <div className="wrap">
        <div className="split">
          <h2>
            The headlines <br />
            behind the market
          </h2>
          <p>Read what is shaping prices and investor sentiment today.</p>
        </div>
        <div className={styles.lead}>
          {leadStories.map(({ image, alt, title, topic, age }) => (
            <article key={title}>
              <Image src={photos[image]} alt={alt} sizes="(max-width: 1000px) 95vw, 710px" className="photo" />
              <h3>{title}</h3>
              <p>
                {topic}, {age}
              </p>
            </article>
          ))}
        </div>
        <div className={styles.rest}>
          {stories.map(({ title, topic, age }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>
                {topic}, {age}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
