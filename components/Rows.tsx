import { Icon, type IconName } from "./Icon";
import styles from "./Rows.module.css";

export type Row = { title: string; text: string; tags?: string[]; icon?: IconName };

/** A list of large rows, each with a blue square before its title. */
export function Rows({ items }: { items: readonly Row[] }) {
  return (
    <ul className={styles.rows}>
      {items.map(({ icon, title, text, tags }) => (
        <li key={title}>
          <h3>{title}</h3>
          <div>
            <p>{text}</p>
            {tags && (
              <ul className={styles.tags}>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </div>
          {icon && (
            <span className="chip">
              <Icon name={icon} size={26} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
