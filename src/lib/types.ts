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

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "paid" | "pending" | "overdue" | "system";
};

export type RevenuePoint = {
  month: string;
  cents: number;
};

export const PLAN = {
  id: "pro" as const,
  name: "Portico Pro",
  priceCents: 4900,
  interval: "month" as const,
  features: [
    "Unlimited client workspaces",
    "Invoice & payment tracking",
    "Checkout → Pro plan in Supabase",
    "Admin overview & MRR",
    "Priority support queue",
  ],
};

export function invoiceSummary(invoices: Invoice[]) {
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

export function adminMrr(clients: Client[]) {
  return clients
    .filter((c) => c.status === "active")
    .reduce((s, c) => s + c.mrrCents, 0);
}
