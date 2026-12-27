import { planFeatures, plans } from "@/lib/content";
import { signUpHref } from "@/lib/site";
import { Icon } from "./Icon";
import styles from "./Plans.module.css";

export function Plans() {
  return (
    <section id="plans" className={`section ${styles.plans}`}>
      <div className="wrap">
        <div className="split">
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
              <ul>
                {planFeatures.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={20} stroke={2} />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href={signUpHref} className={i === plans.length - 1 ? "button" : "button ghost"}>
                Select {name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
