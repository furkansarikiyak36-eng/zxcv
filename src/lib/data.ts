// Unified data layer. Reads from Supabase when enabled, otherwise the built-in
// mock source — so every page works with or without a backend.

import type { Category, Session, ProgramSummary, ProgramResolved } from '@/types';
import { supabaseEnabled } from './config';
import { supabaseServer } from './supabase/server';
import {
  categories as mockCategories,
  sessions as mockSessions,
  programs as mockPrograms,
} from './mock-data';

export async function getCategories(): Promise<Category[]> {
  if (!supabaseEnabled()) return mockCategories;
  const sb = supabaseServer();
  if (!sb) return mockCategories;
  const { data } = await sb.from('categories').select('*').order('name');
  return (data ?? []) as Category[];
}

export async function getSessions(): Promise<Session[]> {
  if (!supabaseEnabled()) return mockSessions;
  const sb = supabaseServer();
  if (!sb) return mockSessions;
  const { data } = await sb.from('sessions').select('*').order('created_at', { ascending: false });
  return normalizeSessions(data ?? []);
}

export async function getSessionById(id: string): Promise<Session | null> {
  if (!supabaseEnabled()) return mockSessions.find((s) => s.id === id) ?? null;
  const sb = supabaseServer();
  if (!sb) return mockSessions.find((s) => s.id === id) ?? null;
  const { data } = await sb.from('sessions').select('*').eq('id', id).maybeSingle();
  return data ? normalizeSessions([data])[0] : null;
}

export async function getProgramSummaries(): Promise<ProgramSummary[]> {
  if (!supabaseEnabled()) {
    return mockPrograms.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      cover_url: p.cover_url,
      weekCount: p.weeks.length,
      dayCount: p.weeks.reduce((n, w) => n + w.days.length, 0),
    }));
  }
  const sb = supabaseServer();
  if (!sb) return [];
  const { data } = await sb
    .from('programs')
    .select('id,title,description,cover_url, program_weeks(id, program_days(id))');
  return (data ?? []).map((p: any) => ({
    id: p.id,
    title: p.title,
    description: p.description ?? '',
    cover_url: p.cover_url ?? '',
    weekCount: p.program_weeks?.length ?? 0,
    dayCount: (p.program_weeks ?? []).reduce((n: number, w: any) => n + (w.program_days?.length ?? 0), 0),
  }));
}

export async function getProgramResolved(id: string): Promise<ProgramResolved | null> {
  if (!supabaseEnabled()) {
    const p = mockPrograms.find((x) => x.id === id);
    if (!p) return null;
    return {
      id: p.id,
      title: p.title,
      description: p.description,
      cover_url: p.cover_url,
      weeks: p.weeks.map((w) => ({
        id: w.id,
        week_number: w.week_number,
        title: w.title,
        days: w.days
          .map((d) => {
            const session = mockSessions.find((s) => s.id === d.session_id);
            return session ? { id: d.id, day_number: d.day_number, title: d.title, session } : null;
          })
          .filter((d): d is NonNullable<typeof d> => d !== null),
      })),
    };
  }

  const sb = supabaseServer();
  if (!sb) return null;
  const { data } = await sb
    .from('programs')
    .select(
      'id,title,description,cover_url, program_weeks(id,week_number,title, program_days(id,day_number,title, sessions(*)))',
    )
    .eq('id', id)
    .maybeSingle();
  if (!data) return null;
  const p = data as any;
  return {
    id: p.id,
    title: p.title,
    description: p.description ?? '',
    cover_url: p.cover_url ?? '',
    weeks: (p.program_weeks ?? [])
      .sort((a: any, b: any) => a.week_number - b.week_number)
      .map((w: any) => ({
        id: w.id,
        week_number: w.week_number,
        title: w.title ?? '',
        days: (w.program_days ?? [])
          .filter((d: any) => d.sessions)
          .sort((a: any, b: any) => a.day_number - b.day_number)
          .map((d: any) => ({
            id: d.id,
            day_number: d.day_number,
            title: d.title ?? '',
            session: normalizeSessions([d.sessions])[0],
          })),
      })),
  };
}

// Coerce nullable Supabase columns into the non-null UI Session shape.
function normalizeSessions(rows: any[]): Session[] {
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description ?? '',
    cover_url: r.cover_url ?? '',
    audio_url: r.audio_url,
    duration: r.duration ?? 0,
    category_id: r.category_id ?? '',
    is_premium: Boolean(r.is_premium),
    guide: r.guide ?? undefined,
    tags: r.tags ?? undefined,
    plays: r.plays ?? undefined,
    level: r.level ?? undefined,
    isNew: r.is_new ?? undefined,
  }));
}
