import { Button } from "../../components/Button/Button";
import { GlassInput } from "../../components/GlassField/GlassField";
import { INSIGHTS } from "../../data/dashboard";
import styles from "./InsightsBand.module.css";

export function InsightsBand() {
  return (
    <section className={styles.band} aria-labelledby="insights-heading">
      <div className={styles.head}>
        <div>
          <h2 id="insights-heading" className={styles.title}>
            AI insights
          </h2>
          <p className={styles.sub}>Fresh signals from your studio ledger.</p>
        </div>
        <span className={styles.badge}>3 NEW</span>
      </div>

      <ul className={styles.grid}>
        {INSIGHTS.map((insight) => (
          <li key={insight.id} className={styles.card}>
            <p className={styles.category}>{insight.category}</p>
            <p className={styles.body}>{insight.body}</p>
            <button type="button" className={styles.action}>
              {insight.action} ↗
            </button>
          </li>
        ))}
      </ul>

      <form
        className={styles.ask}
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <GlassInput
          label="Ask Magnific"
          hideLabel
          name="ask"
          placeholder="Ask anything…"
          className={styles.askField}
        />
        <Button type="submit" variant="primary">
          Ask
        </Button>
      </form>
    </section>
  );
}
