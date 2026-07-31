import { Button } from "../Button/Button";
import styles from "./TopBar.module.css";

export type TopBarProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
};

export function TopBar({ menuOpen, onMenuToggle }: TopBarProps) {
  return (
    <header className={styles.topBar}>
      <div className={styles.leading}>
        <Button
          variant="quiet"
          className={styles.menuButton}
          ariaExpanded={menuOpen}
          ariaControls="app-sidebar"
          onClick={onMenuToggle}
        >
          Menu
        </Button>
        <p className={styles.mobileBrand}>Magnific</p>
      </div>

      <label className={styles.search}>
        <span className={styles.visuallyHidden}>Search studio</span>
        <input
          type="search"
          placeholder="Search creations, styles, projects…"
          autoComplete="off"
        />
      </label>

      <div className={styles.actions}>
        <Button variant="ghost">Invite</Button>
        <span className={styles.avatar} aria-hidden="true">
          NA
        </span>
        <span className={styles.visuallyHidden}>Account: North atelier</span>
      </div>
    </header>
  );
}
