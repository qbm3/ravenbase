import { contact, footerGroups, legal, sampleNote } from "@/lib/content";
import { Bars } from "./Bars";
import { Logo } from "./Logo";
import { Scramble } from "./Scramble";
import { SiteLink } from "./SiteLink";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`wrap ${styles.columns}`}>
        <div className={styles.brand}>
          <Logo size={30} />
          <p>One secure platform to trade global markets, follow live prices and copy experts.</p>
        </div>
        {footerGroups.map(({ title, links }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {links.map(({ label, href }) => (
                <li key={label}>
                  <SiteLink href={href}>
                    <Scramble>{label}</Scramble>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3>Contact</h3>
          <dl>
            {contact.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div id="legal" className={`wrap ${styles.legal}`}>
        {legal.map(([title, text]) => (
          <div key={title}>
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <p className={`wrap ${styles.end}`}>© 2026 Ravenbase. All rights reserved. {sampleNote}</p>
      <Bars heights={[34, 52, 68, 86, 68, 52, 34]} />
    </footer>
  );
}
