"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/content";
import { logInHref, signUpHref } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

const MOBILE = "mobile";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  const close = () => setOpen(null);
  const toggle = (name: string) => setOpen((now) => (now === name ? null : name));

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      root.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      ref={root}
      className={styles.header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className={`${styles.bar} glass`}>
        <a href="#top" className={styles.home} aria-label="Ravenbase home">
          <Logo />
        </a>

        <nav aria-label="Main" className={styles.desktop}>
          {navItems.map((item) =>
            "href" in item ? (
              <a key={item.label} href={item.href} className={styles.item}>
                {item.label}
              </a>
            ) : (
              <div key={item.label} className={styles.group}>
                <button type="button" className={styles.item} aria-expanded={open === item.label} aria-controls={`menu-${item.label}`} onClick={() => toggle(item.label)}>
                  {item.label}
                  <Icon name="down" size={16} stroke={2} className={styles.arrow} />
                </button>
                <div id={`menu-${item.label}`} className={styles.menu} data-open={open === item.label}>
                  {item.links.map((link) => (
                    <a key={link.label} href={link.href} onClick={close}>
                      {link.label}
                      <span>{link.note}</span>
                    </a>
                  ))}
                </div>
              </div>
            ),
          )}
        </nav>

        <div className={styles.account}>
          <a href={logInHref} className={`${styles.item} ${styles.logIn}`}>
            Log in
          </a>
          <a href={signUpHref} className="button small">
            Sign up
          </a>
          <button type="button" className={styles.burger} aria-label="Menu" aria-expanded={open === MOBILE} aria-controls="menu-mobile" onClick={() => toggle(MOBILE)}>
            <i />
            <i />
          </button>
        </div>
      </div>

      <nav id="menu-mobile" aria-label="Menu" className={`${styles.menu} ${styles.sheet}`} data-open={open === MOBILE}>
        {navItems.map((item) =>
          "href" in item ? (
            <a key={item.label} href={item.href} onClick={close}>
              {item.label}
            </a>
          ) : (
            <div key={item.label} className={styles.sheetGroup}>
              <p>{item.label}</p>
              {item.links.map((link) => (
                <a key={link.label} href={link.href} onClick={close}>
                  {link.label}
                </a>
              ))}
            </div>
          ),
        )}
        <a href={logInHref} onClick={close}>
          Log in
        </a>
      </nav>
    </header>
  );
}
