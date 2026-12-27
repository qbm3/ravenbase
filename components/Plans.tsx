import { planFeatures, plans } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import styles from "./Plans.module.css";

export function Plans() {
  return (
    <section id="plans" className={styles.plans}>
      <div className="head">
        <h2>
          Choose a plan <br />
          built around you
        </h2>
        <p>Each plan is set by capital, so you can match it to your goals, risk tolerance and market access.</p>
      </div>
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
            <a href={signUpHref} className="button light">
              Select {name}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
