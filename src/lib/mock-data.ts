export type InvoiceStatus = "paid" | "pending" | "overdue";
export type PlanId = "free" | "pro";

export type Invoice = {
  id: string;
  number: string;
  client: string;
  description: string;
  amountCents: number;
  status: InvoiceStatus;
  issuedAt: string;
  dueAt: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: PlanId;
  mrrCents: number;
  status: "active" | "trial" | "churned";
  joinedAt: string;
};

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "client" | "admin";
  plan: PlanId;
  company: string;
};

export const PLAN = {
  id: "pro" as const,
  name: "Portico Pro",
  priceCents: 4900,
  interval: "month" as const,
  features: [
    "Unlimited client workspaces",
    "Invoice & payment tracking",
    "Mock Stripe checkout",
    "Admin overview & MRR",
    "Priority support queue",
  ],
};

export const CURRENT_USER: SessionUser = {
  id: "u_1",
  name: "Maya Chen",
  email: "maya@northwind.studio",
  role: "admin",
  plan: "free",
  company: "Northwind Studio",
};

export const INVOICES: Invoice[] = [
  {
    id: "inv_1",
    number: "PRT-1042",
    client: "Northwind Studio",
    description: "Retainer — June",
    amountCents: 480000,
    status: "paid",
    issuedAt: "2026-06-01",
    dueAt: "2026-06-15",
  },
  {
    id: "inv_2",
    number: "PRT-1048",
    client: "Northwind Studio",
    description: "Brand system expansion",
    amountCents: 320000,
    status: "pending",
    issuedAt: "2026-07-01",
    dueAt: "2026-07-20",
  },
  {
    id: "inv_3",
    number: "PRT-1051",
    client: "Harbor Collective",
    description: "Portal onboarding",
    amountCents: 150000,
    status: "overdue",
    issuedAt: "2026-05-12",
    dueAt: "2026-05-28",
  },
  {
    id: "inv_4",
    number: "PRT-1055",
    client: "Lumen Labs",
    description: "Q2 design sprint",
    amountCents: 890000,
    status: "paid",
    issuedAt: "2026-06-18",
    dueAt: "2026-07-02",
  },
  {
    id: "inv_5",
    number: "PRT-1059",
    client: "Field & Form",
    description: "Website refresh",
    amountCents: 560000,
    status: "pending",
    issuedAt: "2026-07-08",
    dueAt: "2026-07-25",
  },
  {
    id: "inv_6",
    number: "PRT-1063",
    client: "Northwind Studio",
    description: "Retainer — July",
    amountCents: 480000,
    status: "pending",
    issuedAt: "2026-07-10",
    dueAt: "2026-07-24",
  },
  {
    id: "inv_7",
    number: "PRT-1066",
    client: "Cedar & Co",
    description: "Kickoff package",
    amountCents: 210000,
    status: "paid",
    issuedAt: "2026-07-03",
    dueAt: "2026-07-17",
  },
  {
    id: "inv_8",
    number: "PRT-1070",
    client: "Orbit Finance",
    description: "Dashboard UI kit",
    amountCents: 740000,
    status: "overdue",
    issuedAt: "2026-06-05",
    dueAt: "2026-06-22",
  },
];

export const CLIENTS: Client[] = [
  {
    id: "c_1",
    name: "Maya Chen",
    email: "maya@northwind.studio",
    company: "Northwind Studio",
    plan: "pro",
    mrrCents: 4900,
    status: "active",
    joinedAt: "2026-01-14",
  },
  {
    id: "c_2",
    name: "Jordan Blake",
    email: "jordan@harbor.co",
    company: "Harbor Collective",
    plan: "pro",
    mrrCents: 4900,
    status: "active",
    joinedAt: "2026-02-02",
  },
  {
    id: "c_3",
    name: "Sam Rivera",
    email: "sam@lumenlabs.io",
    company: "Lumen Labs",
    plan: "free",
    mrrCents: 0,
    status: "trial",
    joinedAt: "2026-06-20",
  },
  {
    id: "c_4",
    name: "Avery Kim",
    email: "avery@fieldandform.com",
    company: "Field & Form",
    plan: "pro",
    mrrCents: 4900,
    status: "active",
    joinedAt: "2026-03-11",
  },
  {
    id: "c_5",
    name: "Chris Nolan",
    email: "chris@cedar.co",
    company: "Cedar & Co",
    plan: "free",
    mrrCents: 0,
    status: "churned",
    joinedAt: "2025-11-08",
  },
  {
    id: "c_6",
    name: "Riley Park",
    email: "riley@orbit.finance",
    company: "Orbit Finance",
    plan: "pro",
    mrrCents: 4900,
    status: "active",
    joinedAt: "2026-04-01",
  },
];

export function invoiceSummary(invoices: Invoice[] = INVOICES) {
  const paid = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amountCents, 0);
  const pending = invoices
    .filter((i) => i.status === "pending")
    .reduce((s, i) => s + i.amountCents, 0);
  const overdue = invoices
    .filter((i) => i.status === "overdue")
    .reduce((s, i) => s + i.amountCents, 0);
  return { paid, pending, overdue, total: paid + pending + overdue };
}

export function adminMrr(clients: Client[] = CLIENTS) {
  return clients
    .filter((c) => c.status === "active")
    .reduce((s, c) => s + c.mrrCents, 0);
}

/** Monthly collected revenue (cents) for sparkline / chart */
export const REVENUE_SERIES = [
  { month: "Jan", cents: 1820000 },
  { month: "Feb", cents: 2100000 },
  { month: "Mar", cents: 1980000 },
  { month: "Apr", cents: 2450000 },
  { month: "May", cents: 2680000 },
  { month: "Jun", cents: 2510000 },
  { month: "Jul", cents: 3120000 },
];

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "paid" | "pending" | "overdue" | "system";
};

export const ACTIVITY: ActivityItem[] = [
  {
    id: "a1",
    title: "Invoice PRT-1066 sent",
    detail: "Northwind Studio · Retainer — July",
    time: "2h ago",
    tone: "pending",
  },
  {
    id: "a2",
    title: "Payment received",
    detail: "Cedar & Co · PRT-1063",
    time: "Yesterday",
    tone: "paid",
  },
  {
    id: "a3",
    title: "Overdue reminder queued",
    detail: "Orbit Finance · PRT-1070",
    time: "Yesterday",
    tone: "overdue",
  },
  {
    id: "a4",
    title: "Workspace synced",
    detail: "Harbor Collective portal updated",
    time: "Tue",
    tone: "system",
  },
  {
    id: "a5",
    title: "Invoice PRT-1055 created",
    detail: "Field & Form · Website refresh",
    time: "Mon",
    tone: "pending",
  },
];
