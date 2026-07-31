import { Button } from "../Button/Button";
import { GlassInput } from "../GlassField/GlassField";
import { NAV_GROUPS, USER, type NavId } from "../../data/dashboard";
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
        <div className={styles.brandRow}>
          <span className={styles.logoMark} aria-hidden="true" />
          <div>
            <p className={styles.brand}>Magnific</p>
            <p className={styles.brandMeta}>Studio finance</p>
          </div>
        </div>

        <GlassInput
          label="Search"
          hideLabel
          placeholder="Search…"
          className={styles.search}
          trailing={<kbd className={styles.kbd}>⌘K</kbd>}
        />

        <nav className={styles.nav} aria-label="Dashboard">
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className={styles.group}>
              <p className={styles.groupLabel}>{group.label}</p>
              <ul className={styles.list}>
                {group.items.map((item) => {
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
                        <span>{item.label}</span>
                        {item.badge != null ? (
                          <span className={styles.badge}>{item.badge}</span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className={styles.aiCard}>
          <p className={styles.aiTitle}>Ask Magnific AI</p>
          <p className={styles.aiBody}>
            Forecast cash and draft follow-ups without leaving the desk.
          </p>
          <Button variant="primary" size="sm">
            Open assistant
          </Button>
        </div>

        <div className={styles.user}>
          <span className={styles.avatar} aria-hidden="true">
            {USER.initials}
          </span>
          <div className={styles.userCopy}>
            <p className={styles.userName}>{USER.name}</p>
            <p className={styles.userEmail}>{USER.email}</p>
          </div>
        </div>
      </aside>
    </>
  );
}
