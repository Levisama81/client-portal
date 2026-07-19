import { CURRENT_USER, type PlanId, type SessionUser } from "./mock-data";

const SESSION_KEY = "portico_session";
const PLAN_KEY = "portico_plan";

export type StoredSession = {
  user: SessionUser;
  signedInAt: string;
};

function canUseStorage() {
  return typeof window !== "undefined";
}

export function getSession(): StoredSession | null {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

export function isSignedIn(): boolean {
  return !!getSession();
}

export function getCurrentUser(): SessionUser | null {
  const session = getSession();
  if (!session) return null;
  const plan = (localStorage.getItem(PLAN_KEY) as PlanId | null) ?? session.user.plan;
  return { ...session.user, plan };
}

export function signIn(email: string, _password: string): SessionUser {
  const user: SessionUser = {
    ...CURRENT_USER,
    email: email.trim() || CURRENT_USER.email,
    plan: (localStorage.getItem(PLAN_KEY) as PlanId | null) ?? "free",
  };
  const session: StoredSession = {
    user,
    signedInAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return user;
}

export function signOut(): void {
  if (!canUseStorage()) return;
  localStorage.removeItem(SESSION_KEY);
}

export function setPlan(plan: PlanId): void {
  if (!canUseStorage()) return;
  localStorage.setItem(PLAN_KEY, plan);
  const session = getSession();
  if (session) {
    session.user.plan = plan;
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

export function getPlan(): PlanId {
  if (!canUseStorage()) return "free";
  return (localStorage.getItem(PLAN_KEY) as PlanId | null) ?? "free";
}
