import styles from "./Tabs.module.css";

type Props = { label: string; options: readonly string[]; value: number; onChange: (index: number) => void; className?: string };

/** A joined row of square toggles. */
export function Tabs({ label, options, value, onChange, className = "" }: Props) {
  return (
    <div role="group" aria-label={label} className={`${styles.tabs} ${className}`}>
      {options.map((option, i) => (
        <button key={option} type="button" aria-pressed={i === value} onClick={() => onChange(i)}>
          {option}
        </button>
      ))}
    </div>
  );
}
