import { Icon } from "./Icon";
import { SiteLink } from "./SiteLink";

type Props = { href: string; children: string; light?: boolean; className?: string; onClick?: () => void };

/** On hover a dark panel tips up from below, the words roll over and the icon makes a quarter turn. */
export function Button({ href, children, light, className = "", onClick }: Props) {
  return (
    <SiteLink href={href} className={`button ${light ? "light" : ""} ${className}`} onClick={onClick}>
      <span className="button-text">
        <span>{children}</span>
      </span>
      <span className="button-icon" aria-hidden="true">
        <Icon name="arrow" size={16} />
        <Icon name="arrow" size={16} />
      </span>
    </SiteLink>
  );
}
