'use client';

import { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { usePlayerStore } from '@/lib/store/playerStore';
import { useProgressStore } from '@/lib/store/progressStore';
import { playerControls } from '@/lib/player-controls';

/**
 * Owns the single Howl instance for the whole app.
 * MUST be mounted exactly once (see PlayerProvider) to avoid double audio.
 */
export function useAudioPlayer() {
  const howlRef = useRef<Howl | null>(null);
  const rafRef = useRef<number>(0);

  const current = usePlayerStore((s) => s.current);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const volume = usePlayerStore((s) => s.volume);
  const speed = usePlayerStore((s) => s.speed);

  // Create / swap the Howl when the track changes.
  useEffect(() => {
    const {
      setDuration,
      setCurrentTime,
      setError,
      next,
    } = usePlayerStore.getState();

    if (howlRef.current) {
      howlRef.current.unload();
      howlRef.current = null;
    }
    cancelAnimationFrame(rafRef.current);

    if (!current) return;

    const howl = new Howl({
      src: [current.audio_url],
      html5: true, // required for background playback / streaming
      volume: usePlayerStore.getState().volume,
      rate: usePlayerStore.getState().speed,
      onload: () => {
        setDuration(howl.duration());
        setError(null);
      },
      onloaderror: () => setError('Could not load audio file.'),
      onplayerror: () => {
        setError('Playback error. Tap play to retry.');
        howl.once('unlock', () => howl.play());
      },
      onplay: () => {
        setError(null);
        const tick = () => {
          if (howl.playing()) {
            const t = howl.seek() as number;
            setCurrentTime(t);
            const dur = howl.duration();
            useProgressStore.getState().update(current.id, t, dur);
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      },
      onpause: () => cancelAnimationFrame(rafRef.current),
      onstop: () => cancelAnimationFrame(rafRef.current),
      onend: () => {
        cancelAnimationFrame(rafRef.current);
        useProgressStore.getState().update(current.id, current.duration, current.duration);
        next();
      },
    });

    howlRef.current = howl;
    howl.play();

    // Wire transport controls for the rest of the app.
    playerControls.seek = (time: number) => {
      howl.seek(time);
      usePlayerStore.getState().setCurrentTime(time);
    };
    playerControls.skipForward = () => {
      const t = Math.min((howl.seek() as number) + 10, howl.duration() || 0);
      playerControls.seek(t);
    };
    playerControls.skipBackward = () => {
      const t = Math.max((howl.seek() as number) - 10, 0);
      playerControls.seek(t);
    };

    return () => {
      howl.unload();
      cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  // Play / pause.
  useEffect(() => {
    const howl = howlRef.current;
    if (!howl) return;
    if (isPlaying) {
      if (!howl.playing()) howl.play();
    } else if (howl.playing()) {
      howl.pause();
    }
  }, [isPlaying]);

  // Volume & speed.
  useEffect(() => {
    howlRef.current?.volume(volume);
  }, [volume]);

  useEffect(() => {
    howlRef.current?.rate(speed);
  }, [speed]);
}
