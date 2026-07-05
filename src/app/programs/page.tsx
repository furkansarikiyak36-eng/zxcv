import ProgramCard from '@/components/ProgramCard';
import { getProgramSummaries } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function ProgramsPage() {
  const programs = await getProgramSummaries();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white">Weekly plans</h1>
        <p className="mt-1 max-w-xl text-sm text-slate-400">
          A plan is a guided routine — a short session each day for a week. It&apos;s the difference between
          &ldquo;I meditated once&rdquo; and a habit that sticks. Pick one and follow it day by day.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {programs.map((p) => (
          <ProgramCard key={p.id} program={p} />
        ))}
      </div>
      {programs.length === 0 && <p className="text-slate-400">No plans yet.</p>}
    </div>
  );
}
