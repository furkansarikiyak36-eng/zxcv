'use client';

import { usePlayerStore } from '@/lib/store/playerStore';
import { useUiStore } from '@/lib/store/uiStore';
import { playerControls } from '@/lib/player-controls';
import { Slider } from '@/components/ui/Slider';
import { Button } from '@/components/ui/Button';
import { formatTime } from '@/lib/utils';
import CoverArt from './CoverArt';

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export default function FullPlayer() {
  const current = usePlayerStore((s) => s.current);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const currentTime = usePlayerStore((s) => s.currentTime);
  const duration = usePlayerStore((s) => s.duration);
  const volume = usePlayerStore((s) => s.volume);
  const speed = usePlayerStore((s) => s.speed);
  const error = usePlayerStore((s) => s.error);
  const toggle = usePlayerStore((s) => s.toggle);
  const next = usePlayerStore((s) => s.next);
  const previous = usePlayerStore((s) => s.previous);
  const setVolume = usePlayerStore((s) => s.setVolume);
  const setSpeed = usePlayerStore((s) => s.setSpeed);

  const expanded = useUiStore((s) => s.playerExpanded);
  const closePlayer = useUiStore((s) => s.closePlayer);

  if (!current || !expanded) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-slate-950/95 p-6 text-white">
      <Button variant="ghost" className="absolute right-4 top-4" onClick={closePlayer}>
        ▾ Minimize
      </Button>

      <CoverArt title={current.title} paletteSeed={current.id} className="h-60 w-60 rounded-2xl shadow-2xl" />

      <div className="text-center">
        <h2 className="text-2xl font-semibold">{current.title}</h2>
        <p className="text-sm text-slate-400">{process.env.NEXT_PUBLIC_APP_NAME || 'Meditation'}</p>
      </div>

      {error && <p className="text-sm text-rose-400">{error}</p>}

      <div className="w-full max-w-md">
        <Slider
          aria-label="Seek"
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          onChange={(v) => playerControls.seek(v)}
        />
        <div className="mt-1 flex justify-between text-xs text-slate-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <Button variant="ghost" size="icon" aria-label="Previous" onClick={previous}>⏮</Button>
        <Button variant="ghost" size="icon" aria-label="Back 10 seconds" onClick={() => playerControls.skipBackward()}>-10</Button>
        <Button
          size="lg"
          className="h-16 w-16 rounded-full text-2xl"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          onClick={toggle}
        >
          {isPlaying ? '⏸' : '▶︎'}
        </Button>
        <Button variant="ghost" size="icon" aria-label="Forward 10 seconds" onClick={() => playerControls.skipForward()}>+10</Button>
        <Button variant="ghost" size="icon" aria-label="Next" onClick={next}>⏭</Button>
      </div>

      <div className="flex w-full max-w-md items-center gap-4">
        <span aria-hidden>🔊</span>
        <Slider aria-label="Volume" min={0} max={1} step={0.01} value={volume} onChange={setVolume} className="flex-1" />
        <select
          aria-label="Playback speed"
          value={speed}
          onChange={(e) => setSpeed(parseFloat(e.target.value))}
          className="rounded border border-white/20 bg-transparent px-2 py-1 text-sm"
        >
          {SPEEDS.map((s) => (
            <option key={s} value={s} className="bg-slate-900">{s}x</option>
          ))}
        </select>
      </div>
    </div>
  );
}
