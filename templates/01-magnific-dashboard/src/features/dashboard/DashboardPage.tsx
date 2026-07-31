import { Button } from "../../components/Button/Button";
import { CreationCard } from "../../components/CreationCard/CreationCard";
import { CREATIONS, QUICK_TOOLS } from "../../data/dashboard";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="dashboard-heading">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>North atelier</p>
          <h1 id="dashboard-heading" className={styles.title}>
            Magnific
          </h1>
          <p className={styles.lede}>
            Shape stills, recover detail, and keep every creation in one quiet
            studio.
          </p>
          <div className={styles.ctaRow}>
            <Button variant="primary">New creation</Button>
            <Button variant="ghost">Browse library</Button>
          </div>
        </div>

        <div className={styles.heroStage} aria-hidden="true">
          <div className={styles.stageGlow} />
          <div className={styles.stageFrame}>
            <span className={styles.stageLabel}>Live canvas</span>
            <div className={styles.stageArt} />
          </div>
        </div>
      </section>

      <section className={styles.tools} aria-labelledby="tools-heading">
        <div className={styles.sectionHead}>
          <h2 id="tools-heading">Start from here</h2>
          <p>Three paths into the studio — keep the rest out of the way.</p>
        </div>
        <ul className={styles.toolList}>
          {QUICK_TOOLS.map((tool) => (
            <li key={tool.id}>
              <button type="button" className={styles.tool}>
                <span className={styles.toolLabel}>{tool.label}</span>
                <span className={styles.toolDesc}>{tool.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.recent} aria-labelledby="recent-heading">
        <div className={styles.sectionHead}>
          <h2 id="recent-heading">Recent creations</h2>
          <p>Open anything to continue editing, upscaling, or branching.</p>
        </div>
        <div className={styles.grid}>
          {CREATIONS.map((creation, index) => (
            <CreationCard
              key={creation.id}
              creation={creation}
              index={index}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
