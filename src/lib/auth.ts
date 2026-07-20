import { getSupabase } from "@/lib/supabase/client";
import { fetchProfile } from "@/lib/data";
import type { PlanId, SessionUser } from "@/lib/types";

export type AuthResult = {
  user: SessionUser | null;
  error: string | null;
};

export async function getSessionUser(): Promise<SessionUser | null> {
  return fetchProfile();
}

export async function isSignedIn(): Promise<boolean> {
  const supabase = getSupabase();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return !!session;
}

export async function signIn(
  email: string,
  password: string,
): Promise<AuthResult> {
  const supabase = getSupabase();
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) return { user: null, error: error.message };
  const user = await fetchProfile();
  return { user, error: null };
}

export async function signUp(
  email: string,
  password: string,
  fullName: string,
  company: string,
): Promise<AuthResult> {
  const supabase = getSupabase();
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        full_name: fullName.trim() || email.split("@")[0],
        company: company.trim() || "My Studio",
      },
    },
  });
  if (error) return { user: null, error: error.message };

  // If email confirmation is required, session may be null
  if (!data.session) {
    return {
      user: null,
      error:
        "Check your email to confirm, or disable Confirm email in Supabase Auth settings for instant demo logins.",
    };
  }

  const user = await fetchProfile();
  return { user, error: null };
}

export async function signOut(): Promise<void> {
  const supabase = getSupabase();
  await supabase.auth.signOut();
}

export async function getPlan(): Promise<PlanId> {
  const user = await fetchProfile();
  return user?.plan ?? "free";
}
