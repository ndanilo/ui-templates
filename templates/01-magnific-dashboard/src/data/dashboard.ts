export type NavId =
  | "dashboard"
  | "cashflow"
  | "reports"
  | "transactions"
  | "payouts"
  | "incoming"
  | "account"
  | "invoices"
  | "customers"
  | "integrations"
  | "security";

export type NavItem = {
  id: NavId;
  label: string;
  badge?: number;
};

export type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "overview",
    label: "Overview",
    items: [
      { id: "dashboard", label: "Dashboard" },
      { id: "cashflow", label: "Cashflow" },
      { id: "reports", label: "Reports & Insights" },
    ],
  },
  {
    id: "money",
    label: "Money",
    items: [
      { id: "transactions", label: "Transactions", badge: 12 },
      { id: "payouts", label: "Payouts" },
      { id: "incoming", label: "Incoming Payments" },
      { id: "account", label: "Business Account" },
      { id: "invoices", label: "Invoices", badge: 3 },
    ],
  },
  {
    id: "manage",
    label: "Manage",
    items: [
      { id: "customers", label: "Customers" },
      { id: "integrations", label: "Integrations" },
      { id: "security", label: "Security & Access" },
    ],
  },
];

export type CashflowMonth = {
  month: string;
  inflow: number;
  outflow: number;
};

export const CASHFLOW: CashflowMonth[] = [
  { month: "Jan", inflow: 42, outflow: 28 },
  { month: "Feb", inflow: 38, outflow: 31 },
  { month: "Mar", inflow: 51, outflow: 34 },
  { month: "Apr", inflow: 46, outflow: 30 },
  { month: "May", inflow: 58, outflow: 41 },
  { month: "Jun", inflow: 62, outflow: 39 },
  { month: "Jul", inflow: 55, outflow: 44 },
  { month: "Aug", inflow: 67, outflow: 48 },
  { month: "Sep", inflow: 61, outflow: 43 },
  { month: "Oct", inflow: 72, outflow: 50 },
  { month: "Nov", inflow: 69, outflow: 47 },
  { month: "Dec", inflow: 78, outflow: 52 },
];

export type Insight = {
  id: string;
  category: string;
  body: string;
  action: string;
};

export const INSIGHTS: Insight[] = [
  {
    id: "i1",
    category: "Spend",
    body: "Vendor spend is 12% above your 3-month average. Two invoices look ready to renegotiate.",
    action: "Review spend",
  },
  {
    id: "i2",
    category: "Receivables",
    body: "Three invoices totaling $8,420 are past due. A gentle nudge usually clears them in 5 days.",
    action: "Follow up",
  },
  {
    id: "i3",
    category: "Forecast",
    body: "Cash runway stays healthy if outflows hold. July looks like a strong surplus month.",
    action: "Open forecast",
  },
];

export type SpendCategory = {
  id: string;
  label: string;
  percent: number;
  amount: string;
};

export const SPEND_CATEGORIES: SpendCategory[] = [
  { id: "s1", label: "Vendors", percent: 94, amount: "$18.4k" },
  { id: "s2", label: "Salaries", percent: 82, amount: "$12.1k" },
  { id: "s3", label: "Marketing", percent: 61, amount: "$5.6k" },
];

export const USER = {
  name: "Ilias Miah",
  email: "ilias@magnific.studio",
  initials: "IM",
};
