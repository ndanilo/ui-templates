import type { Creation } from "../../data/dashboard";
import styles from "./CreationCard.module.css";

export type CreationCardProps = {
  creation: Creation;
  index: number;
};

export function CreationCard({ creation, index }: CreationCardProps) {
  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${80 + index * 60}ms` }}
    >
      <button type="button" className={styles.hit}>
        <div
          className={`${styles.preview} ${styles[creation.tone]}`}
          aria-hidden="true"
        >
          <span className={styles.glow} />
          <span className={styles.grain} />
        </div>
        <div className={styles.meta}>
          <h3 className={styles.title}>{creation.title}</h3>
          <p className={styles.detail}>{creation.meta}</p>
        </div>
      </button>
    </article>
  );
}
