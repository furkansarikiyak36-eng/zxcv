import type { Category, Session, Program } from '@/types';

// The skeleton's data source. Replace with Supabase queries when you go live.
// Cover art is generated (see CoverArt.tsx) — no cover_url needed.
//
// PREMIUM RULE (kept consistent so it's explainable to users):
//   Free    = short basics (≤ 5 min)
//   Premium = 10-minute deep-dive sessions + full plans.
// `is_premium` below is derived from duration to honor that rule.

const A = {
  min1: '/sample-content/s-1min.mp3',
  min3a: '/sample-content/morning-calm.mp3',
  min3b: '/sample-content/stress-reset.mp3',
  min3c: '/sample-content/sleep-wind-down.mp3',
  min5: '/sample-content/s-5min.mp3',
  min10: '/sample-content/s-10min.mp3',
};

export const categories: Category[] = [
  { id: 'c1', name: 'Morning', slug: 'morning' },
  { id: 'c2', name: 'Focus', slug: 'focus' },
  { id: 'c3', name: 'Stress', slug: 'stress' },
  { id: 'c4', name: 'Sleep', slug: 'sleep' },
];

type Seed = Omit<Session, 'is_premium' | 'cover_url'>;

const seeds: Seed[] = [
  // --- Morning ---
  { id: 's1', title: 'Morning Calm', description: 'Gentle breathing to start the day with a clear, steady mind.', audio_url: A.min3a, duration: 180, category_id: 'c1', guide: 'Ava Reid', tags: ['Breathing', 'Beginner'], plays: 12400, level: 'Beginner' },
  { id: 's2', title: 'Sunrise Breath', description: 'A one-minute reset you can do before your feet hit the floor.', audio_url: A.min1, duration: 60, category_id: 'c1', guide: 'Ava Reid', tags: ['Breathing'], plays: 8300, level: 'Beginner', isNew: true },
  { id: 's3', title: 'Intentions for the Day', description: 'A short reflective practice to set one clear intention.', audio_url: A.min5, duration: 300, category_id: 'c1', guide: 'Marco Silva', tags: ['Reflection'], plays: 5400, level: 'All levels' },
  { id: 's4', title: 'Energizing Body Wake-Up', description: 'A guided body scan that supports gentle morning energy.', audio_url: A.min10, duration: 600, category_id: 'c1', guide: 'Lena Ford', tags: ['Body Scan'], plays: 3100, level: 'All levels' },

  // --- Focus ---
  { id: 's5', title: 'Deep Focus', description: 'Settle attention before a block of deep work.', audio_url: A.min5, duration: 300, category_id: 'c2', guide: 'Marco Silva', tags: ['Focus'], plays: 9900, level: 'All levels' },
  { id: 's6', title: 'Reset Between Tasks', description: 'A quick breath to clear mental clutter between meetings.', audio_url: A.min1, duration: 60, category_id: 'c2', guide: 'Ava Reid', tags: ['Focus', 'Breathing'], plays: 7200, level: 'Beginner', isNew: true },
  { id: 's7', title: 'Flow State', description: 'A longer practice to support sustained concentration.', audio_url: A.min10, duration: 600, category_id: 'c2', guide: 'Lena Ford', tags: ['Focus'], plays: 2600, level: 'Advanced' },

  // --- Stress ---
  { id: 's8', title: 'Stress Reset', description: 'Down-regulate and release tension from shoulders and jaw.', audio_url: A.min3b, duration: 180, category_id: 'c3', guide: 'Lena Ford', tags: ['Breathing', 'Beginner'], plays: 15200, level: 'Beginner' },
  { id: 's9', title: 'Unclench: Jaw & Shoulders', description: 'A targeted body scan for where stress hides.', audio_url: A.min5, duration: 300, category_id: 'c3', guide: 'Marco Silva', tags: ['Body Scan'], plays: 6100, level: 'All levels' },
  { id: 's10', title: 'Calm the Racing Mind', description: 'A grounding practice that supports an anxious moment.', audio_url: A.min10, duration: 600, category_id: 'c3', guide: 'Ava Reid', tags: ['Anxiety'], plays: 4300, level: 'All levels' },

  // --- Sleep ---
  { id: 's11', title: 'Sleep Wind-Down', description: 'An evening body scan that supports restful sleep.', audio_url: A.min3c, duration: 180, category_id: 'c4', guide: 'Lena Ford', tags: ['Body Scan'], plays: 18900, level: 'All levels' },
  { id: 's12', title: 'Two-Minute Drift', description: 'A tiny practice for when you wake at 3am.', audio_url: A.min1, duration: 60, category_id: 'c4', guide: 'Ava Reid', tags: ['Breathing'], plays: 10100, level: 'Beginner', isNew: true },
  { id: 's13', title: 'Evening Gratitude', description: 'Close the day with a short reflection on what went well.', audio_url: A.min5, duration: 300, category_id: 'c4', guide: 'Marco Silva', tags: ['Reflection'], plays: 5900, level: 'All levels' },
  { id: 's14', title: 'Deep Rest Body Scan', description: 'A slow, full-body scan to sink into deep rest.', audio_url: A.min10, duration: 600, category_id: 'c4', guide: 'Lena Ford', tags: ['Body Scan'], plays: 7700, level: 'All levels' },
];

// Premium rule applied here: 10-minute (600s) sessions are the premium deep dives.
export const sessions: Session[] = seeds.map((s) => ({
  ...s,
  cover_url: '',
  is_premium: s.duration >= 600,
}));

export const programs: Program[] = [
  {
    id: 'p1',
    title: 'Calm in 7 Days',
    description: 'A daily calm habit — one short session each day for a week.',
    cover_url: '',
    weeks: [
      {
        id: 'p1w1',
        week_number: 1,
        title: 'Your first week',
        days: [
          { id: 'p1d1', day_number: 1, title: 'Arrive', session_id: 's1' },
          { id: 'p1d2', day_number: 2, title: 'Soften', session_id: 's8' },
          { id: 'p1d3', day_number: 3, title: 'Focus', session_id: 's5' },
          { id: 'p1d4', day_number: 4, title: 'Unclench', session_id: 's9' },
          { id: 'p1d5', day_number: 5, title: 'Reflect', session_id: 's3' },
          { id: 'p1d6', day_number: 6, title: 'Gratitude', session_id: 's13' },
          { id: 'p1d7', day_number: 7, title: 'Rest', session_id: 's11' },
        ],
      },
    ],
  },
  {
    id: 'p2',
    title: 'Morning Ritual',
    description: '5 days · ~5 min each morning to start grounded.',
    cover_url: '',
    weeks: [
      {
        id: 'p2w1',
        week_number: 1,
        title: 'Weekday mornings',
        days: [
          { id: 'p2d1', day_number: 1, title: 'Wake gently', session_id: 's2' },
          { id: 'p2d2', day_number: 2, title: 'Steady mind', session_id: 's1' },
          { id: 'p2d3', day_number: 3, title: 'Set intention', session_id: 's3' },
          { id: 'p2d4', day_number: 4, title: 'Clear focus', session_id: 's6' },
          { id: 'p2d5', day_number: 5, title: 'Deep focus', session_id: 's5' },
        ],
      },
    ],
  },
  {
    id: 'p3',
    title: 'Sleep Reset',
    description: '7 nights · wind down and rebuild a calmer bedtime.',
    cover_url: '',
    weeks: [
      {
        id: 'p3w1',
        week_number: 1,
        title: 'A week of better nights',
        days: [
          { id: 'p3d1', day_number: 1, title: 'Drift', session_id: 's12' },
          { id: 'p3d2', day_number: 2, title: 'Gratitude', session_id: 's13' },
          { id: 'p3d3', day_number: 3, title: 'Wind down', session_id: 's11' },
          { id: 'p3d4', day_number: 4, title: 'Quiet the mind', session_id: 's10' },
          { id: 'p3d5', day_number: 5, title: 'Deep rest', session_id: 's14' },
          { id: 'p3d6', day_number: 6, title: 'Drift again', session_id: 's12' },
          { id: 'p3d7', day_number: 7, title: 'Full rest', session_id: 's14' },
        ],
      },
    ],
  },
];

export function getSession(id: string): Session | undefined {
  return sessions.find((s) => s.id === id);
}

export function getProgram(id: string): Program | undefined {
  return programs.find((p) => p.id === id);
}

export function getCategoryName(id: string): string {
  return categories.find((c) => c.id === id)?.name ?? 'Other';
}
