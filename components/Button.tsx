import { SiteLink } from "./SiteLink";

type Props = { href: string; children: string; light?: boolean; className?: string; onClick?: () => void };

/** On hover a dark panel tips up from below and the words roll over. */
export function Button({ href, children, light, className = "", onClick }: Props) {
  return (
    <SiteLink href={href} className={`button ${light ? "light" : ""} ${className}`} onClick={onClick}>
      <span className="button-text">
        <span>{children}</span>
      </span>
    </SiteLink>
  );
}
