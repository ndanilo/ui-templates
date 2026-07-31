import { CashflowChart } from "./CashflowChart";
import { DashboardHeader } from "./DashboardHeader";
import { InsightsBand } from "./InsightsBand";
import { KpiRow } from "./KpiRow";
import { SpendingCard } from "./SpendingCard";
import styles from "./DashboardPage.module.css";

export type DashboardPageProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
};

export function DashboardPage({ menuOpen, onMenuToggle }: DashboardPageProps) {
  return (
    <div className={styles.page}>
      <DashboardHeader menuOpen={menuOpen} onMenuToggle={onMenuToggle} />
      <KpiRow />
      <InsightsBand />
      <div className={styles.bottom}>
        <CashflowChart />
        <SpendingCard />
      </div>
    </div>
  );
}
