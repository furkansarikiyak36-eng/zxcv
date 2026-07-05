// Central app + data-source configuration.

export const appConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'Serenity',
  tagline: process.env.NEXT_PUBLIC_APP_TAGLINE || 'Guided audio for focus, calm, and sleep.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
};

/** Are Supabase credentials present in the environment? */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

/**
 * Whether the app should read live data from Supabase.
 * Defaults to the built-in mock source so the skeleton runs with no backend.
 */
export function supabaseEnabled(): boolean {
  const source = process.env.NEXT_PUBLIC_DATA_SOURCE || 'mock';
  return source === 'supabase' && isSupabaseConfigured();
}
