import { NAV_ITEMS, type NavId } from "../../data/dashboard";
import styles from "./Sidebar.module.css";

export type SidebarProps = {
  activeId: NavId;
  open: boolean;
  onNavigate: (id: NavId) => void;
  onClose: () => void;
};

export function Sidebar({ activeId, open, onNavigate, onClose }: SidebarProps) {
  return (
    <>
      <button
        type="button"
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ""}`}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <aside
        id="app-sidebar"
        className={`${styles.sidebar} ${open ? styles.open : ""}`}
        aria-label="Primary"
      >
        <div className={styles.brandBlock}>
          <p className={styles.brand}>Magnific</p>
          <p className={styles.brandMeta}>Creative studio</p>
        </div>

        <nav className={styles.nav} aria-label="Studio">
          <ul className={styles.list}>
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`${styles.link} ${isActive ? styles.linkActive : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                  >
                    <span className={styles.dot} aria-hidden="true" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.footer}>
          <p className={styles.footerLabel}>Workspace</p>
          <p className={styles.footerValue}>North atelier</p>
        </div>
      </aside>
    </>
  );
}
