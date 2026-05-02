import { createClient } from "@supabase/supabase-js";

// Astro exposes env vars prefixed with PUBLIC_ to client code
const env = (import.meta as ImportMeta & { env: Record<string, string> }).env;
const supabaseUrl = env.PUBLIC_SUPABASE_URL as string | undefined;
const supabaseAnonKey = env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.warn("Supabase environment variables are missing. Set PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY.");
}

export const supabase = createClient(
  supabaseUrl ?? "https://your-project.supabase.co",
  supabaseAnonKey ?? "public-anon-key"
);
