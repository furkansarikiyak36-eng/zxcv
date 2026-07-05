export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; avatar_url: string | null; subscription_tier: 'free' | 'premium'; created_at: string };
        Insert: { id: string; full_name?: string | null; avatar_url?: string | null; subscription_tier?: 'free' | 'premium' };
        Update: { full_name?: string | null; avatar_url?: string | null; subscription_tier?: 'free' | 'premium' };
      };
      categories: {
        Row: { id: string; name: string; slug: string; created_at: string };
        Insert: { id?: string; name: string; slug: string };
        Update: { name?: string; slug?: string };
      };
      sessions: {
        Row: { id: string; title: string; description: string | null; cover_url: string | null; audio_url: string; duration: number; category_id: string | null; is_premium: boolean; coach_id: string | null; created_at: string };
        Insert: { id?: string; title: string; description?: string | null; cover_url?: string | null; audio_url: string; duration: number; category_id?: string | null; is_premium?: boolean; coach_id?: string | null };
        Update: { title?: string; description?: string | null; cover_url?: string | null; audio_url?: string; duration?: number; category_id?: string | null; is_premium?: boolean };
      };
      programs: {
        Row: { id: string; title: string; description: string | null; cover_url: string | null; coach_id: string | null; created_at: string };
        Insert: { id?: string; title: string; description?: string | null; cover_url?: string | null; coach_id?: string | null };
        Update: { title?: string; description?: string | null; cover_url?: string | null };
      };
      program_weeks: {
        Row: { id: string; program_id: string; week_number: number; title: string | null };
        Insert: { id?: string; program_id: string; week_number: number; title?: string | null };
        Update: { title?: string | null };
      };
      program_days: {
        Row: { id: string; week_id: string; day_number: number; title: string | null; session_id: string | null };
        Insert: { id?: string; week_id: string; day_number: number; title?: string | null; session_id?: string | null };
        Update: { title?: string | null; session_id?: string | null };
      };
      progress: {
        Row: { user_id: string; session_id: string; completed: boolean; listened_seconds: number; updated_at: string };
        Insert: { user_id: string; session_id: string; completed?: boolean; listened_seconds?: number };
        Update: { completed?: boolean; listened_seconds?: number };
      };
    };
  };
}
