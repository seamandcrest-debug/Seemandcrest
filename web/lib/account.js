import { supabase } from './supabase';

export async function getSession() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session || null;
}

export async function getAccessToken() {
  const session = await getSession();
  return session?.access_token || '';
}

export function watchSession(onChange) {
  if (!supabase) {
    onChange(null);
    return () => {};
  }
  supabase.auth.getSession().then(({ data }) => onChange(data.session || null));
  const { data } = supabase.auth.onAuthStateChange((_event, session) => onChange(session || null));
  return () => data.subscription.unsubscribe();
}
