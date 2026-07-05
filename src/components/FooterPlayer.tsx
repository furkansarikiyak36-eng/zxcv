'use client';

import { usePlayerStore } from '@/lib/store/playerStore';
import { useUiStore } from '@/lib/store/uiStore';
import { Button } from '@/components/ui/Button';
import CoverArt from './CoverArt';

export default function FooterPlayer() {
  const current = usePlayerStore((s) => s.current);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const currentTime = usePlayerStore((s) => s.currentTime);
  const duration = usePlayerStore((s) => s.duration);
  const toggle = usePlayerStore((s) => s.toggle);
  const reset = usePlayerStore((s) => s.reset);
  const openPlayer = useUiStore((s) => s.openPlayer);

  if (!current) return null;
  const pct = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-slate-900/95 backdrop-blur">
      <div className="mx-auto flex max-w-screen-lg items-center gap-3 px-4 py-2">
        <button className="flex min-w-0 flex-1 items-center gap-3 text-left" onClick={openPlayer}>
          <CoverArt title={current.title} paletteSeed={current.id} showGlyph={false} className="h-10 w-10 rounded" />
          <div className="min-w-0 flex-1">
            <p className="line-clamp-1 text-sm font-medium text-white">{current.title}</p>
            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </button>
        <Button variant="ghost" size="icon" aria-label={isPlaying ? 'Pause' : 'Play'} onClick={toggle}>
          {isPlaying ? '⏸' : '▶︎'}
        </Button>
        <Button variant="ghost" size="icon" aria-label="Close player" onClick={reset}>
          ✕
        </Button>
      </div>
    </div>
  );
}
