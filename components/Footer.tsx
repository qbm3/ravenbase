import { contact, footerGroups, legal } from "@/lib/content";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`wrap ${styles.columns}`}>
        <div className={styles.brand}>
          <Logo size={26} />
          <p>One secure platform to trade global markets, follow live prices and copy experts.</p>
        </div>
        {footerGroups.map(({ title, links }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {links.map(({ label, href }) => (
                <li key={label}>{href ? <a href={href}>{label}</a> : label}</li>
              ))}
            </ul>
          </div>
        ))}
        <dl className={styles.contact}>
          {contact.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div id="legal" className={`wrap ${styles.legal}`}>
        {legal.map(([title, text]) => (
          <div key={title}>
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className={`wrap ${styles.end}`}>
        <span>© 2026 Ravenbase</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}
