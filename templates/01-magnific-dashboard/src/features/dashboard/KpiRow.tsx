import { Button } from "../../components/Button/Button";
import styles from "./KpiRow.module.css";

export function KpiRow() {
  return (
    <section className={styles.row} aria-label="Key metrics">
      <article className={`${styles.card} ${styles.balance}`}>
        <p className={styles.label}>Available balance</p>
        <p className={styles.value}>$75,876.00</p>
        <p className={styles.trend}>
          <span className={styles.up}>+18%</span> vs last month
        </p>
        <div className={styles.spark} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className={styles.actions}>
          <Button variant="primary" size="sm">
            + Add money
          </Button>
          <Button variant="secondary" size="sm">
            Send
          </Button>
          <Button variant="ghost" size="sm">
            Request
          </Button>
        </div>
      </article>

      <article className={styles.card}>
        <p className={styles.label}>Inflows</p>
        <p className={styles.value}>$48,320.00</p>
        <p className={styles.trend}>
          <span className={styles.up}>+9%</span> vs last month
        </p>
        <dl className={styles.split}>
          <div>
            <dt>Invoices</dt>
            <dd>$31.2k</dd>
          </div>
          <div>
            <dt>Payouts</dt>
            <dd>$17.1k</dd>
          </div>
        </dl>
      </article>

      <article className={styles.card}>
        <p className={styles.label}>Outflows</p>
        <p className={styles.value}>$36,900.00</p>
        <p className={styles.trend}>Vendors lead this cycle</p>
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.segA} style={{ width: "48%" }} />
          <span className={styles.segB} style={{ width: "32%" }} />
          <span className={styles.segC} style={{ width: "20%" }} />
        </div>
        <ul className={styles.legend}>
          <li>Vendors</li>
          <li>Salaries</li>
          <li>Other</li>
        </ul>
      </article>
    </section>
  );
}
