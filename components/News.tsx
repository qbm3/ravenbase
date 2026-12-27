import Image from "next/image";
import { leadStories, stories } from "@/lib/content";
import phone from "@/public/images/phone.webp";
import tablet from "@/public/images/tablet.webp";
import { Icon } from "./Icon";
import styles from "./News.module.css";

const photos: Record<string, typeof phone> = { phone, tablet };

/** `bare` leaves out the heading, for pages that have their own. */
export function News({ bare = false }: { bare?: boolean }) {
  return (
    <section id="news" className="section">
      <div className="wrap">
        {!bare && (
          <div className="head">
            <h2>
              The headlines{" "}
              <span className={`chip blue ${styles.mark}`}>
                <Icon name="news" size={24} stroke={1.4} />
              </span>{" "}
              <br />
              behind the market
            </h2>
            <p>Read what is shaping prices and investor sentiment today.</p>
          </div>
        )}
        <div className={styles.grid}>
          {leadStories.map(({ image, alt, title, topic, age }) => (
            <article key={title} className={styles.lead}>
              <Image src={photos[image]} alt={alt} sizes="(max-width: 1000px) 95vw, 500px" />
              <div>
                <h3>{title}</h3>
                <p>
                  {topic}, {age}
                </p>
              </div>
            </article>
          ))}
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
      </div>
    </section>
  );
}
