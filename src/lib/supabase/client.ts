import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Public anon key — safe in the browser. Env overrides if set on Vercel. */
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://exchiyyycliptkozlksw.supabase.co";

const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4Y2hpeXl5Y2xpcHRrb3psa3N3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ1NDk1NjIsImV4cCI6MjEwMDEyNTU2Mn0.vVUlqWTT13qa2FJPJ2R4Ka37VSsuZ3wkOnP8vodYZ9Q";

let browserClient: SupabaseClient | null = null;

export function getSupabase() {
  if (!browserClient) {
    browserClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return browserClient;
}

export const supabaseConfig = {
  url: SUPABASE_URL,
  anonKey: SUPABASE_ANON_KEY,
};
