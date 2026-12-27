"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import { navItems, type NavItem } from "@/lib/content";
import { logInHref, signUpHref } from "@/lib/site";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Scramble } from "./Scramble";
import { SiteLink } from "./SiteLink";
import styles from "./Header.module.css";

const MOBILE = "mobile";
/** Leaves time to cross from a menu button to the panel without closing it. */
const GRACE = 140;

const groups = navItems.filter((item): item is Extract<NavItem, { links: unknown }> => "links" in item);

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  // The group last shown keeps its place in the panel while the panel closes.
  const [shown, setShown] = useState(0);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = (name: string | null) => {
    clearTimeout(timer.current);
    const index = groups.findIndex((g) => g.label === name);
    if (index >= 0) setShown(index);
    setOpen(name);
  };
  const close = () => show(null);
  const later = (action: () => void) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(action, GRACE);
  };
  const isMouse = (e: ReactPointerEvent) => e.pointerType === "mouse";

  // With a mouse the panel opens on hover, so a click must not close it again. Keys and touch toggle it.
  const press = (e: MouseEvent, name: string) => {
    const mouse = (e.nativeEvent as globalThis.PointerEvent).pointerType === "mouse";
    show(open === name && !mouse ? null : name);
  };

  const toggleSheet = () => {
    root.current?.style.setProperty("--sheet-top", `${root.current.getBoundingClientRect().bottom}px`);
    show(open === MOBILE ? null : MOBILE);
  };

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
    // The sheet belongs to the small layout, so it closes when the window grows past it.
    const wide = window.matchMedia("(min-width: 1001px)");
    const onWide = () => setOpen(null);
    if (open === MOBILE) document.documentElement.style.overflow = "hidden";
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const panelOpen = open !== null && open !== MOBILE;

  return (
    <>
      <div className={styles.dim} data-open={panelOpen} aria-hidden="true" />
      <header
        ref={root}
        className={styles.header}
        onPointerLeave={(e) => isMouse(e) && panelOpen && later(close)}
        onPointerEnter={() => clearTimeout(timer.current)}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
        }}
      >
        <div className={styles.bar}>
          <SiteLink href="/" className={styles.home} aria-label="Ravenbase home">
            <Logo size={22} />
          </SiteLink>

          <nav aria-label="Main" className={styles.desktop}>
            {navItems.map((item) =>
              "href" in item ? (
                <SiteLink key={item.label} href={item.href} className={styles.item} onPointerEnter={(e) => isMouse(e) && panelOpen && later(close)} onClick={close}>
                  <Scramble>{item.label}</Scramble>
                  <span className="chip">
                    <Icon name={item.icon} size={16} />
                  </span>
                </SiteLink>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  className={styles.item}
                  aria-expanded={open === item.label}
                  aria-controls={`menu-${item.label}`}
                  onPointerEnter={(e) => isMouse(e) && (panelOpen ? show(item.label) : later(() => show(item.label)))}
                  onPointerLeave={(e) => isMouse(e) && !panelOpen && clearTimeout(timer.current)}
                  onClick={(e) => press(e, item.label)}
                >
                  <Scramble>{item.label}</Scramble>
                  <span className="chip">
                    <Icon name="plus" size={16} />
                  </span>
                </button>
              ),
            )}
          </nav>

          <div className={styles.account}>
            <SiteLink href={logInHref} className={`${styles.item} ${styles.logIn}`} onClick={close}>
              <Scramble>Log in</Scramble>
            </SiteLink>
            <Button href={signUpHref} className={styles.signUp} onClick={close}>
              Sign up
            </Button>
            <button type="button" className={styles.burger} aria-label="Menu" aria-expanded={open === MOBILE} aria-controls="menu-mobile" onClick={toggleSheet}>
              <i />
              <i />
            </button>
          </div>
        </div>

        <div className={styles.panel} data-open={panelOpen}>
          {groups.map((group, i) => (
            <div key={group.label} id={`menu-${group.label}`} className={styles.group} data-here={i === shown || undefined}>
              <p>{group.intro}</p>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <SiteLink href={link.href} onClick={close}>
                      <span className="chip">
                        <Icon name={link.icon} size={18} />
                      </span>
                      <span>
                        <Scramble>{link.label}</Scramble>
                        <small>{link.note}</small>
                      </span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <nav id="menu-mobile" aria-label="Menu" className={styles.sheet} data-open={open === MOBILE}>
          <div className={styles.scroll}>
            {groups.map((group) => (
              <div key={group.label} className={styles.sheetGroup}>
                <p>{group.label}</p>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <SiteLink href={link.href} onClick={close}>
                        <Scramble play={open === MOBILE}>{link.label}</Scramble>
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className={styles.sheetGroup}>
              {navItems.map(
                (item) =>
                  "href" in item && (
                    <SiteLink key={item.label} href={item.href} onClick={close}>
                      <Scramble play={open === MOBILE}>{item.label}</Scramble>
                    </SiteLink>
                  ),
              )}
            </div>
          </div>
          <div className={`buttons ${styles.sheetFoot}`}>
            <Button href={signUpHref} onClick={close}>
              Sign up
            </Button>
            <Button href={logInHref} light onClick={close}>
              Log in
            </Button>
          </div>
        </nav>
      </header>
    </>
  );
}
