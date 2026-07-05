'use client';

import { useMemo } from 'react';
import type { ProgramResolved, DayResolved, Session } from '@/types';
import { useProgressStore } from '@/lib/store/progressStore';
import { tryPlay } from '@/lib/play-helpers';
import CoverArt from './CoverArt';

function DayRow({ day, queue }: { day: DayResolved; queue: Session[] }) {
  const completed = useProgressStore((s) => s.bySession[day.session.id]?.completed);
  return (
    <button
      onClick={() => tryPlay(day.session, queue)}
      className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-slate-900 p-3 text-left transition hover:border-brand/60"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-xs text-slate-300">
        {day.day_number}
      </span>
      <span className="flex-1">
        <span className="block text-sm font-medium text-white">{day.title || day.session.title}</span>
        <span className="block text-xs text-slate-400">
          {day.session.title}
          {day.session.is_premium ? ' · Premium' : ''}
        </span>
      </span>
      <span className="text-lg">{completed ? '✓' : '▶︎'}</span>
    </button>
  );
}

export default function ProgramDetail({ program }: { program: ProgramResolved }) {
  const queue: Session[] = useMemo(
    () => program.weeks.flatMap((w) => w.days.map((d) => d.session)),
    [program],
  );

  const total = queue.length;
  const done = useProgressStore((s) => queue.filter((q) => s.bySession[q.id]?.completed).length);
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-2xl">
      <CoverArt title={program.title} paletteSeed={program.id} className="h-56 w-full rounded-2xl" />
      <h1 className="mt-5 text-3xl font-bold text-white">{program.title}</h1>
      <p className="mt-2 text-slate-300">{program.description}</p>

      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-400">
          <span>Progress</span>
          <span>{done}/{total} · {pct}%</span>
        </div>
        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {program.weeks.map((week) => (
          <section key={week.id}>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Week {week.week_number}{week.title ? ` · ${week.title}` : ''}
            </h2>
            <div className="space-y-2">
              {week.days.map((day) => (
                <DayRow key={day.id} day={day} queue={queue} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-8 text-xs text-slate-500">For educational purposes; not medical advice.</p>
    </div>
  );
}
