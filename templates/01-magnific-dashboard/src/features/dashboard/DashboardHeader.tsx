import { Button } from "../../components/Button/Button";
import { GlassSelect } from "../../components/GlassField/GlassField";
import styles from "./DashboardHeader.module.css";

export type DashboardHeaderProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
};

export function DashboardHeader({ menuOpen, onMenuToggle }: DashboardHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.titleBlock}>
        <Button
          variant="quiet"
          className={styles.menuButton}
          ariaExpanded={menuOpen}
          ariaControls="app-sidebar"
          onClick={onMenuToggle}
        >
          Menu
        </Button>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.status}>
            <span className={styles.liveDot} aria-hidden="true" />
            Live — updated 2 min ago
          </p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <GlassSelect label="Accounts" hideLabel className={styles.select}>
          <option>All accounts</option>
          <option>Operating</option>
          <option>Reserve</option>
        </GlassSelect>
        <GlassSelect label="Period" hideLabel className={styles.select}>
          <option>Jul 2025</option>
          <option>Jun 2025</option>
          <option>May 2025</option>
        </GlassSelect>
        <Button variant="secondary">Export</Button>
        <Button variant="ghost" ariaLabel="Notifications" className={styles.iconBtn}>
          ●
        </Button>
      </div>
    </header>
  );
}
