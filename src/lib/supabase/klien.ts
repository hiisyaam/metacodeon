import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { type Database } from './tipeDatabase';

const urlSupabase = (
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ??
  import.meta.env.VITE_SUPABASE_URL ??
  ''
).trim();

const kunciPublikSupabase = (
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  ''
).trim();

export const apakahSupabaseTerkonfigurasi =
  urlSupabase.length > 0 && kunciPublikSupabase.length > 0;

export const klienSupabase: SupabaseClient<Database> | null = apakahSupabaseTerkonfigurasi
  ? createClient<Database>(urlSupabase, kunciPublikSupabase, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export function ambilKlienSupabase(): SupabaseClient<Database> {
  if (!klienSupabase) {
    throw new Error(
      'Konfigurasi Supabase belum lengkap. Pastikan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY tersedia di berkas .env.',
    );
  }
  return klienSupabase;
}
