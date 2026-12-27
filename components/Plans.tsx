import { planFeatures, plans } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import { Button } from "./Button";
import styles from "./Plans.module.css";

/** `bare` leaves out the heading, for pages that have their own. */
export function Plans({ bare = false }: { bare?: boolean }) {
  return (
    <section id="plans" className={styles.plans} data-bare={bare || undefined}>
      {!bare && <div className="head">
        <h2>
          Choose a plan <br />
          built around you
        </h2>
        <p>Each plan is set by capital, so you can match it to your goals, risk tolerance and market access.</p>
      </div>}
      <div className={styles.stairs}>
        {plans.map(({ name, range }, i) => (
          <article key={name} style={{ "--step": i } as React.CSSProperties}>
            <h3>{name}</h3>
            <p className="number">{range}</p>
            <ul className="tree">
              {planFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Button href={signUpHref} light>
              {`Select ${name}`}
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
