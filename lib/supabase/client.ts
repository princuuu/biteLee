import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export function createClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Supabase URL and anon key are required. Check your .env.local file.');
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

// Singleton instance for components that just need to read/subscribe (e.g. AuthPanel's canUseAuth check)
export const supabase = isSupabaseConfigured ? createClient() : null;