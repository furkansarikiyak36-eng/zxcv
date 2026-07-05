export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  audio_url: string;
  duration: number; // seconds
  category_id: string;
  is_premium: boolean;
  // Discovery metadata (optional so the Supabase path stays compatible)
  guide?: string;
  tags?: string[];
  plays?: number;
  level?: 'Beginner' | 'All levels' | 'Advanced';
  isNew?: boolean;
}

// --- Raw program shape (mock source / supabase rows) ---
export interface ProgramDay {
  id: string;
  day_number: number;
  title: string;
  session_id: string;
}

export interface ProgramWeek {
  id: string;
  week_number: number;
  title: string;
  days: ProgramDay[];
}

export interface Program {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  weeks: ProgramWeek[];
}

// --- Resolved shapes consumed by the UI (session embedded) ---
export interface ProgramSummary {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  weekCount: number;
  dayCount: number;
}

export interface DayResolved {
  id: string;
  day_number: number;
  title: string;
  session: Session;
}

export interface WeekResolved {
  id: string;
  week_number: number;
  title: string;
  days: DayResolved[];
}

export interface ProgramResolved {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  weeks: WeekResolved[];
}

export type SubscriptionTier = 'free' | 'premium';
