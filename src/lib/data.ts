import { getSupabase } from "@/lib/supabase/client";
import type {
  ActivityItem,
  Client,
  Invoice,
  InvoiceStatus,
  PlanId,
  RevenuePoint,
  SessionUser,
} from "@/lib/types";

type ProfileRow = {
  id: string;
  full_name: string;
  email: string;
  company: string;
  role: "client" | "admin";
  plan: PlanId;
};

type InvoiceRow = {
  id: string;
  number: string;
  client_name: string;
  description: string;
  amount_cents: number;
  status: InvoiceStatus;
  issued_at: string;
  due_at: string;
};

type ClientRow = {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: PlanId;
  mrr_cents: number;
  status: "active" | "trial" | "churned";
  joined_at: string;
};

type ActivityRow = {
  id: string;
  title: string;
  detail: string;
  tone: ActivityItem["tone"];
  occurred_at: string;
};

type RevenueRow = {
  month_label: string;
  cents: number;
  sort_order: number;
};

function mapInvoice(row: InvoiceRow): Invoice {
  return {
    id: row.id,
    number: row.number,
    client: row.client_name,
    description: row.description,
    amountCents: row.amount_cents,
    status: row.status,
    issuedAt: row.issued_at,
    dueAt: row.due_at,
  };
}

function mapClient(row: ClientRow): Client {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    company: row.company,
    plan: row.plan,
    mrrCents: row.mrr_cents,
    status: row.status,
    joinedAt: row.joined_at,
  };
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export async function fetchProfile(): Promise<SessionUser | null> {
  const supabase = getSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, company, role, plan")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !data) {
    return {
      id: user.id,
      name: user.user_metadata?.full_name ?? user.email?.split("@")[0] ?? "User",
      email: user.email ?? "",
      role: "admin",
      plan: "free",
      company: user.user_metadata?.company ?? "My Studio",
    };
  }

  const row = data as ProfileRow;
  return {
    id: row.id,
    name: row.full_name,
    email: row.email || user.email || "",
    role: row.role,
    plan: row.plan,
    company: row.company,
  };
}

export async function upgradeToPro(): Promise<void> {
  const supabase = getSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { error } = await supabase
    .from("profiles")
    .update({ plan: "pro" })
    .eq("id", user.id);

  if (error) throw error;
}

export async function fetchInvoices(): Promise<Invoice[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("invoices")
    .select("*")
    .order("issued_at", { ascending: false });

  if (error) throw error;
  return ((data ?? []) as InvoiceRow[]).map(mapInvoice);
}

export async function fetchClients(): Promise<Client[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("joined_at", { ascending: false });

  if (error) throw error;
  return ((data ?? []) as ClientRow[]).map(mapClient);
}

export async function fetchActivity(): Promise<ActivityItem[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("activity_events")
    .select("*")
    .order("occurred_at", { ascending: false })
    .limit(8);

  if (error) throw error;
  return ((data ?? []) as ActivityRow[]).map((row) => ({
    id: row.id,
    title: row.title,
    detail: row.detail,
    tone: row.tone,
    time: relativeTime(row.occurred_at),
  }));
}

export async function fetchRevenueSeries(): Promise<RevenuePoint[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("revenue_months")
    .select("month_label, cents, sort_order")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return ((data ?? []) as RevenueRow[]).map((row) => ({
    month: row.month_label,
    cents: row.cents,
  }));
}
