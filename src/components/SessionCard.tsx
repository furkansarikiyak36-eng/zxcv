'use client';

import Link from 'next/link';
import type { Session } from '@/types';
import { useProgressStore } from '@/lib/store/progressStore';
import { useFavoritesStore } from '@/lib/store/favoritesStore';
import { formatMinutes, formatPlays } from '@/lib/utils';
import CoverArt from './CoverArt';

export default function SessionCard({ session }: { session: Session }) {
  const completed = useProgressStore((s) => s.bySession[session.id]?.completed);
  const listened = useProgressStore((s) => s.bySession[session.id]?.listened ?? 0);
  const isFav = useFavoritesStore((s) => s.ids.includes(session.id));
  const toggleFav = useFavoritesStore((s) => s.toggle);

  const inProgress = listened > 0 && !completed;
  const pct = session.duration ? Math.min(100, (listened / session.duration) * 100) : 0;

  return (
    <Link
      href={`/session/${session.id}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-slate-900 transition hover:border-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <div className="relative aspect-square overflow-hidden">
        <CoverArt
          title={session.title}
          paletteSeed={session.category_id}
          className="h-full w-full transition group-hover:scale-105"
        />

        {/* Free / Premium badge (top-left) */}
        <span
          className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[11px] font-medium ${
            session.is_premium ? 'bg-amber-400/90 text-amber-950' : 'bg-emerald-500/90 text-white'
          }`}
        >
          {session.is_premium ? 'Premium' : 'Free'}
        </span>

        {/* New badge */}
        {session.isNew && (
          <span className="absolute left-2 top-9 rounded-full bg-brand px-2 py-0.5 text-[11px] font-medium text-brand-fg">
            New
          </span>
        )}

        {/* Favorite toggle (top-right) */}
        <button
          type="button"
          aria-label={isFav ? `Remove ${session.title} from saved` : `Save ${session.title}`}
          aria-pressed={isFav}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFav(session.id);
          }}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-base backdrop-blur transition hover:bg-black/70"
        >
          <span aria-hidden>{isFav ? '♥' : '♡'}</span>
        </button>

        {/* Play affordance on hover */}
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition group-hover:opacity-100"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-lg text-slate-900">▶︎</span>
        </span>

        {/* Continue progress bar */}
        {inProgress && (
          <span className="absolute bottom-0 left-0 h-1 bg-brand" style={{ width: `${pct}%` }} />
        )}
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-1 text-sm font-medium text-white">{session.title}</p>
          {completed && <span className="text-emerald-400" aria-label="Completed">✓</span>}
        </div>
        {session.description && (
          <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">{session.description}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
          <span>{formatMinutes(session.duration)}</span>
          {session.guide && (
            <>
              <span aria-hidden>·</span>
              <span>{session.guide}</span>
            </>
          )}
          {session.level && (
            <>
              <span aria-hidden>·</span>
              <span>{session.level}</span>
            </>
          )}
          {session.plays ? (
            <>
              <span aria-hidden>·</span>
              <span>{formatPlays(session.plays)} plays</span>
            </>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
