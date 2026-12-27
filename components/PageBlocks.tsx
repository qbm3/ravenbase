import Image from "next/image";
import type { ReactNode } from "react";
import { contact, instruments } from "@/lib/content";
import { instrumentFacts, type Block, type HomeSection, type Page, type Photo } from "@/lib/pages";
import { signUpHref } from "@/lib/site";
import duo from "@/public/images/duo.webp";
import man from "@/public/images/man.webp";
import phone from "@/public/images/phone.webp";
import tablet from "@/public/images/tablet.webp";
import woman from "@/public/images/woman.webp";
import { Button } from "./Button";
import { Clients } from "./Clients";
import { CopyTrading } from "./CopyTrading";
import { Iso } from "./Iso";
import { LiveMarket } from "./LiveMarket";
import { News } from "./News";
import { PixelEdge } from "./PixelEdge";
import { PixelField } from "./PixelField";
import { Plans } from "./Plans";
import { Platform } from "./Platform";
import { Rows } from "./Rows";
import { Sessions } from "./Sessions";
import { Steps } from "./Steps";
import styles from "./PageBlocks.module.css";

const photos: Record<Photo, typeof duo> = { duo, man, woman, phone, tablet };

const homeSections: Record<HomeSection, ReactNode> = {
  platform: <Platform />,
  sessions: <Sessions />,
  markets: <LiveMarket bare />,
  copy: <CopyTrading />,
  plans: <Plans bare />,
  news: <News bare />,
  clients: <Clients bare />,
  steps: <Steps />,
};

function Content({ block }: { block: Block }) {
  switch (block.kind) {
    case "home":
      return homeSections[block.section];

    case "rows":
      return (
        <section className="section">
          <div className="wrap">
            <h2 className={styles.title}>{block.title}</h2>
            <Rows items={block.items} />
          </div>
        </section>
      );

    case "columns":
      return (
        <section className="section">
          <div className="wrap">
            <h2 className={styles.title}>{block.title}</h2>
            <ul className={styles.columns}>
              {block.items.map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "questions":
      return (
        <section className="section">
          <div className={`wrap ${styles.questions}`}>
            <h2>{block.title}</h2>
            <div>
              {block.items.map(({ question, answer }) => (
                <details key={question} name={block.title}>
                  <summary>
                    {question}
                    <span className="chip" aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      );

    case "photo":
      return (
        <section className="section">
          <div className={`wrap ${styles.photo}`}>
            <Image src={photos[block.photo]} alt={block.alt} sizes="(max-width: 1000px) 95vw, 760px" className="unfold" />
            <div>
              <h2>{block.title}</h2>
              <p>{block.text}</p>
            </div>
          </div>
        </section>
      );

    case "instruments":
      return (
        <section className="section">
          <div className={`wrap ${styles.instruments}`}>
            {instruments.map(({ name, image, text, action }) => (
              <article key={name} id={image} data-lively>
                <Iso drawing={image} className={styles.drawing} />
                <div>
                  <h2>{name}</h2>
                  <p>{text}</p>
                  <ul className="tree">
                    {instrumentFacts[image].map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                  <Button href={signUpHref}>{action}</Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      );

    case "contact":
      return (
        <section className="section">
          <dl className={`wrap ${styles.contact}`}>
            {contact.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
  }
}

export function PageBlocks({ page }: { page: Page }) {
  return (
    <main id="top">
      <section className={styles.top}>
        <PixelField className={styles.field} />
        <div className="wrap">
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </div>
      </section>
      <div className={styles.blocks}>
        {page.blocks.map((block, i) => (
          <Content key={i} block={block} />
        ))}
      </div>
      <section className={`section ${styles.closing}`}>
        <PixelEdge side="top" color="#1f52ff" />
        <div className="wrap">
          <h2>Ready when you are</h2>
          <div className="buttons">
            <Button href={signUpHref} light>
              Create account
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
