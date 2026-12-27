"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { useTravel } from "./PageTransition";

type Props = Omit<ComponentProps<"a">, "href" | "ref"> & { href: string };

/** Every link on the site. Going to another page plays the pixel transition; anything else is a normal link. */
export function SiteLink({ href, ...rest }: Props) {
  const travel = useTravel();
  const pathname = usePathname();
  if (!href.startsWith("/")) return <a href={href} {...rest} />;
  const samePage = (href.split("#")[0] || "/") === pathname;
  return (
    <Link
      href={href}
      aria-current={samePage && !href.includes("#") ? "page" : undefined}
      onNavigate={(e) => {
        if (samePage) return;
        e.preventDefault();
        travel(href);
      }}
      {...rest}
    />
  );
}
