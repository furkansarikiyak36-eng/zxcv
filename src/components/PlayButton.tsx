'use client';

import type { Session } from '@/types';
import { Button } from '@/components/ui/Button';
import { tryPlay } from '@/lib/play-helpers';

export default function PlayButton({
  session,
  queue,
  label = 'Play',
}: {
  session: Session;
  queue?: Session[];
  label?: string;
}) {
  return (
    <Button size="lg" onClick={() => tryPlay(session, queue)}>
      ▶︎ {label}
    </Button>
  );
}
