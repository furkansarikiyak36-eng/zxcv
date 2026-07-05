'use client';

import Link from 'next/link';
import { useUiStore } from '@/lib/store/uiStore';
import { Button } from '@/components/ui/Button';

export default function UpgradePrompt() {
  const show = useUiStore((s) => s.showUpgrade);
  const close = useUiStore((s) => s.closeUpgrade);
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4" onClick={close}>
      <div
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-slate-900 p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-3xl">✨</div>
        <h2 className="mt-3 text-xl font-semibold text-white">A premium deep dive</h2>
        <p className="mt-2 text-sm text-slate-400">
          The short daily basics are free. Premium unlocks the 10-minute deep-dive sessions.
          This is a stub — wire it to your checkout provider.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <Link href="/settings" onClick={close}>
            <Button className="w-full">See plans</Button>
          </Link>
          <Button variant="ghost" className="w-full" onClick={close}>
            Not now
          </Button>
        </div>
      </div>
    </div>
  );
}
