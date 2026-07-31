import { SPEND_CATEGORIES } from "../../data/dashboard";
import styles from "./SpendingCard.module.css";

export function SpendingCard() {
  const ring = 88;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - ring / 100);

  return (
    <section className={styles.panel} aria-labelledby="spending-heading">
      <div className={styles.head}>
        <h2 id="spending-heading">Spending</h2>
        <p>On track this month — $5,100 left in budget.</p>
      </div>

      <div className={styles.ringWrap}>
        <svg className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
          <circle className={styles.track} cx="50" cy="50" r={radius} />
          <circle
            className={styles.progress}
            cx="50"
            cy="50"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className={styles.ringLabel}>
          <strong>{ring}%</strong>
          <span>used</span>
        </div>
      </div>

      <ul className={styles.cats}>
        {SPEND_CATEGORIES.map((cat) => (
          <li key={cat.id}>
            <div className={styles.catHead}>
              <span>{cat.label}</span>
              <span>{cat.amount}</span>
            </div>
            <div className={styles.meter} aria-hidden="true">
              <span style={{ height: `${cat.percent}%` }} />
            </div>
            <p className={styles.pct}>{cat.percent}%</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
