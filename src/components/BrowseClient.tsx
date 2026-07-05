'use client';

import { useMemo, useState } from 'react';
import type { Category, Session } from '@/types';
import SessionCard from './SessionCard';
import { useProgressStore } from '@/lib/store/progressStore';
import { useFavoritesStore } from '@/lib/store/favoritesStore';

type DurationBucket = 'all' | 'short' | 'medium' | 'long';

const MOODS: { label: string; emoji: string; slug: string }[] = [
  { label: 'Calm', emoji: '🌿', slug: 'stress' },
  { label: 'Focus', emoji: '🎯', slug: 'focus' },
  { label: 'Sleep', emoji: '🌙', slug: 'sleep' },
  { label: 'Energy', emoji: '☀️', slug: 'morning' },
];

const DURATIONS: { label: string; value: DurationBucket }[] = [
  { label: 'Any length', value: 'all' },
  { label: '≤ 2 min', value: 'short' },
  { label: '2–7 min', value: 'medium' },
  { label: '7 min +', value: 'long' },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        active ? 'border-brand bg-brand/15 text-white' : 'border-white/15 text-slate-300 hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  );
}

function Grid({ items }: { items: Session[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {items.map((s) => (
        <SessionCard key={s.id} session={s} />
      ))}
    </div>
  );
}

function Section({ title, items }: { title: string; items: Session[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-white">{title}</h2>
      <Grid items={items} />
    </section>
  );
}

export default function BrowseClient({
  sessions,
  categories,
}: {
  sessions: Session[];
  categories: Category[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all'); // 'all' | 'saved' | slug
  const [duration, setDuration] = useState<DurationBucket>('all');

  const progress = useProgressStore((s) => s.bySession);
  const favIds = useFavoritesStore((s) => s.ids);

  const slugById = useMemo(() => {
    const m: Record<string, string> = {};
    for (const c of categories) m[c.id] = c.slug;
    return m;
  }, [categories]);

  const inBucket = (d: number) =>
    duration === 'all' ||
    (duration === 'short' && d <= 120) ||
    (duration === 'medium' && d > 120 && d <= 420) ||
    (duration === 'long' && d > 420);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sessions.filter((s) => {
      if (category === 'saved' && !favIds.includes(s.id)) return false;
      if (category !== 'all' && category !== 'saved' && slugById[s.category_id] !== category) return false;
      if (!inBucket(s.duration)) return false;
      if (q) {
        const hay = `${s.title} ${s.description} ${s.guide ?? ''} ${(s.tags ?? []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessions, query, category, duration, favIds, slugById]);

  const isDefaultView = !query.trim() && category === 'all' && duration === 'all';

  const continueItems = useMemo(
    () =>
      sessions.filter((s) => {
        const p = progress[s.id];
        return p && p.listened > 0 && !p.completed;
      }),
    [sessions, progress],
  );
  const newItems = useMemo(() => sessions.filter((s) => s.isNew), [sessions]);
  const popular = useMemo(
    () => [...sessions].sort((a, b) => (b.plays ?? 0) - (a.plays ?? 0)).slice(0, 4),
    [sessions],
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white">Find a moment of calm</h1>
        <p className="mt-1 text-sm text-slate-400">
          {sessions.length} sessions · guided by real teachers. For educational purposes; not medical advice.
        </p>
      </header>

      {/* Search */}
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sessions, guides, or topics…"
          aria-label="Search sessions"
          className="w-full rounded-lg border border-white/15 bg-slate-900 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand focus:outline-none"
        />
      </div>

      {/* Mood row */}
      <div>
        <p className="mb-2 text-sm text-slate-400">How are you feeling?</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {MOODS.map((m) => (
            <Chip key={m.slug} active={category === m.slug} onClick={() => setCategory(category === m.slug ? 'all' : m.slug)}>
              <span aria-hidden className="mr-1">{m.emoji}</span>
              {m.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-2 border-y border-white/10 py-3">
        <div className="flex gap-2 overflow-x-auto">
          <Chip active={category === 'all'} onClick={() => setCategory('all')}>All</Chip>
          {categories.map((c) => (
            <Chip key={c.id} active={category === c.slug} onClick={() => setCategory(c.slug)}>{c.name}</Chip>
          ))}
          <Chip active={category === 'saved'} onClick={() => setCategory('saved')}>♥ Saved</Chip>
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {DURATIONS.map((d) => (
            <Chip key={d.value} active={duration === d.value} onClick={() => setDuration(d.value)}>{d.label}</Chip>
          ))}
        </div>
      </div>

      {isDefaultView ? (
        <div className="space-y-8">
          <Section title="Continue listening" items={continueItems} />
          <Section title="New this week" items={newItems} />
          <Section title="Popular" items={popular} />
          <Section title="All sessions" items={sessions} />
        </div>
      ) : (
        <div>
          <p className="mb-3 text-sm text-slate-400">
            {filtered.length} result{filtered.length === 1 ? '' : 's'}
          </p>
          {filtered.length > 0 ? (
            <Grid items={filtered} />
          ) : (
            <div className="rounded-xl border border-white/10 bg-slate-900 p-10 text-center">
              <div className="text-3xl">🔍</div>
              <p className="mt-2 font-medium text-white">Nothing matches those filters</p>
              <p className="mt-1 text-sm text-slate-400">Try a different length, category, or search term.</p>
              <button
                type="button"
                className="mt-4 text-sm text-brand hover:underline"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setDuration('all');
                }}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
