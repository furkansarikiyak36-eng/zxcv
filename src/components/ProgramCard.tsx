import Link from 'next/link';
import type { ProgramSummary } from '@/types';
import CoverArt from './CoverArt';

export default function ProgramCard({ program }: { program: ProgramSummary }) {
  return (
    <Link
      href={`/programs/${program.id}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-slate-900 transition hover:border-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <CoverArt title={program.title} paletteSeed={program.id} className="h-full w-full transition group-hover:scale-105" />
      </div>
      <div className="p-4">
        <p className="font-semibold text-white">{program.title}</p>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{program.description}</p>
        <p className="mt-2 text-xs text-brand">
          {program.weekCount} week{program.weekCount === 1 ? '' : 's'} · {program.dayCount} sessions
        </p>
      </div>
    </Link>
  );
}
