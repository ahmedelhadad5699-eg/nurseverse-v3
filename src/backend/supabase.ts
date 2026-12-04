import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isBackendConfigured } from './config';

let client: SupabaseClient | null = null;

/**
 * The one Supabase client, or null while the project is not configured.
 *
 * Session handling is on-device (AsyncStorage) and the client never reads a
 * session out of a URL by itself: the OAuth return trip is handled explicitly
 * in socialAuth.ts so the app decides what happens.
 */
export function getSupabase(): SupabaseClient | null {
  if (!isBackendConfigured()) return null;
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        storage: AsyncStorage as never,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        flowType: 'pkce',
      },
    });
  }
  return client;
}

/** Test seam: drop the cached client. */
export function resetSupabaseClient(): void {
  client = null;
}
