import { useState } from "react";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { TopBar } from "./components/TopBar/TopBar";
import { DashboardPage } from "./features/dashboard/DashboardPage";
import type { NavId } from "./data/dashboard";
import styles from "./App.module.css";

export default function App() {
  const [navId, setNavId] = useState<NavId>("create");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={styles.shell}>
      <Sidebar
        activeId={navId}
        open={menuOpen}
        onNavigate={setNavId}
        onClose={() => setMenuOpen(false)}
      />
      <div className={styles.main}>
        <TopBar
          menuOpen={menuOpen}
          onMenuToggle={() => setMenuOpen((open) => !open)}
        />
        <main id="main" className={styles.content}>
          <DashboardPage />
        </main>
      </div>
    </div>
  );
}
