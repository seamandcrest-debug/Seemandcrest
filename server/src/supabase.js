import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;

export const missing = [
  !SUPABASE_URL && 'SUPABASE_URL',
  !SUPABASE_SERVICE_ROLE_KEY && 'SUPABASE_SERVICE_ROLE_KEY',
].filter(Boolean);

// Service role bypasses RLS, so this client must only ever run on the server.
export const db = missing.length
  ? null
  : createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

export async function checkConnection() {
  if (!db) return { ok: false, error: `Missing in server/.env: ${missing.join(', ')}` };
  const { error } = await db.from('products').select('slug').limit(1);
  if (!error) return { ok: true };
  if (error.code === '42P01' || error.code === 'PGRST205') {
    return { ok: false, error: 'Connected, but tables are missing. Run supabase/setup.sql in the Supabase SQL editor.' };
  }
  return { ok: false, error: error.message || 'Could not reach Supabase' };
}
