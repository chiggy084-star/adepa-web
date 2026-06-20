import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Browser-safe client (anon key)
export const supabase = createClient(url, anonKey);

// Server-only client with full access (never expose to browser)
export function supabaseAdmin() {
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/*
 Supabase SQL — run once in the SQL editor:

 CREATE TABLE waitlist (
   id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
   store_name TEXT        NOT NULL,
   owner_name TEXT        NOT NULL,
   whatsapp   TEXT        NOT NULL,
   store_type TEXT        NOT NULL,
   city       TEXT        NOT NULL,
   created_at TIMESTAMPTZ DEFAULT NOW()
 );

 -- Row-level security: no public reads (admin only via service key)
 ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
 CREATE POLICY "insert_only" ON waitlist FOR INSERT WITH CHECK (true);
*/

export type WaitlistRow = {
  id: string;
  store_name: string;
  owner_name: string;
  whatsapp: string;
  store_type: string;
  city: string;
  created_at: string;
};
