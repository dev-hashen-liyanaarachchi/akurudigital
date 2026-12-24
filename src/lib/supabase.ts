import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Public client-side Supabase configuration (protected by PostgreSQL Row Level Security).
// Can be overridden anytime via NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY.
const DEFAULT_SUPABASE_URL = "https://dlubtiyvlhtrydyocxem.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRsdWJ0aXl2bGh0cnlkeW9jeGVtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgxMDIyODksImV4cCI6MjExMzY3ODI4OX0.LLc03Z5tgpyN5SdqMpkY4mIsAA1F3FEqqHlKJ5UkBXM";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL;
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes("your-project-id") &&
      !supabaseAnonKey.includes("your-supabase-anon-key")
  );
}

let clientInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (!clientInstance && supabaseUrl && supabaseAnonKey) {
    clientInstance = createClient(supabaseUrl, supabaseAnonKey);
  }
  return clientInstance;
}
