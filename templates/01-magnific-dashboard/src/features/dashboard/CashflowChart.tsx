import { CASHFLOW } from "../../data/dashboard";
import styles from "./CashflowChart.module.css";

const maxValue = Math.max(...CASHFLOW.flatMap((m) => [m.inflow, m.outflow]));

export function CashflowChart() {
  return (
    <section className={styles.panel} aria-labelledby="cashflow-heading">
      <div className={styles.head}>
        <h2 id="cashflow-heading">Cashflow</h2>
        <p>Inflow vs outflow across the year</p>
      </div>
      <div className={styles.chart} role="img" aria-label="Monthly inflow and outflow bars">
        {CASHFLOW.map((month) => (
          <div key={month.month} className={styles.col}>
            <div className={styles.bars}>
              <span
                className={styles.in}
                style={{ height: `${(month.inflow / maxValue) * 100}%` }}
                title={`Inflow ${month.inflow}k`}
              />
              <span
                className={styles.out}
                style={{ height: `${(month.outflow / maxValue) * 100}%` }}
                title={`Outflow ${month.outflow}k`}
              />
            </div>
            <span className={styles.month}>{month.month}</span>
          </div>
        ))}
      </div>
      <ul className={styles.legend}>
        <li>
          <span className={styles.swatchIn} /> Inflow
        </li>
        <li>
          <span className={styles.swatchOut} /> Outflow
        </li>
      </ul>
    </section>
  );
}
