import { useState } from "react";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { DashboardPage } from "./features/dashboard/DashboardPage";
import type { NavId } from "./data/dashboard";
import styles from "./App.module.css";

export default function App() {
  const [navId, setNavId] = useState<NavId>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#main">
        Skip to main content
      </a>
      <Sidebar
        activeId={navId}
        open={menuOpen}
        onNavigate={setNavId}
        onClose={() => setMenuOpen(false)}
      />
      <div className={styles.main}>
        <main id="main" className={styles.content}>
          <DashboardPage
            menuOpen={menuOpen}
            onMenuToggle={() => setMenuOpen((open) => !open)}
          />
        </main>
      </div>
    </div>
  );
}
