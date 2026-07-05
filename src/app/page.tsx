import Link from 'next/link';
import { appConfig } from '@/lib/config';
import { getCategories, getProgramSummaries } from '@/lib/data';
import { Button } from '@/components/ui/Button';
import CoverArt from '@/components/CoverArt';
import ProgramCard from '@/components/ProgramCard';

export const dynamic = 'force-dynamic';

const STEPS = [
  { n: '1', t: 'Pick how you feel', d: 'Morning, focus, stress, or sleep — start where you are.' },
  { n: '2', t: 'Press play', d: 'Short guided audio, from one minute to a ten-minute deep dive.' },
  { n: '3', t: 'Build a routine', d: 'Follow a weekly plan so it becomes a habit, not a one-off.' },
];

export default async function Home() {
  const [categories, plans] = await Promise.all([getCategories(), getProgramSummaries()]);

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="pt-6 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-brand">{appConfig.name}</p>
        <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl">
          {appConfig.tagline}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          {appConfig.name} is a calm library of short, guided audio sessions — led by real teachers —
          plus weekly plans that turn a few quiet minutes into a daily habit. Start free, no account needed.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/browse"><Button size="lg">Start free</Button></Link>
          <Link href="/programs"><Button size="lg" variant="outline">See weekly plans</Button></Link>
        </div>
        <p className="mt-3 text-xs text-slate-500">For educational purposes; not medical advice.</p>
      </section>

      {/* Categories */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-white">Start where you are</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href="/browse"
              className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <CoverArt title={c.name} paletteSeed={c.id} className="absolute inset-0 h-full w-full transition group-hover:scale-105" showGlyph={false} />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent p-3">
                <span className="font-semibold text-white">{c.name}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-white">How it works</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-xl border border-white/10 bg-slate-900 p-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand">{s.n}</div>
              <p className="mt-3 font-medium text-white">{s.t}</p>
              <p className="mt-1 text-sm text-slate-400">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly plans */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Weekly plans</h2>
            <p className="text-sm text-slate-400">A guided routine beats a random session — follow a plan day by day.</p>
          </div>
          <Link href="/programs" className="text-sm text-brand hover:underline">All plans →</Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {plans.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>
      </section>

      {/* Premium clarity */}
      <section className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center">
        <h2 className="text-lg font-semibold text-white">Free to start, premium to go deeper</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
          <span className="text-emerald-400">Free</span> gives you the short daily basics (1–5 minutes) and every plan.
          <span className="text-amber-300"> Premium</span> unlocks the 10-minute deep-dive sessions.
        </p>
        <Link href="/browse" className="mt-4 inline-block"><Button>Browse the library</Button></Link>
      </section>
    </div>
  );
}
