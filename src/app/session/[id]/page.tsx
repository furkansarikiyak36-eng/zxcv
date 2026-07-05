import { notFound } from 'next/navigation';
import { getSessionById, getCategories } from '@/lib/data';
import { formatMinutes } from '@/lib/utils';
import PlayButton from '@/components/PlayButton';
import CoverArt from '@/components/CoverArt';

export const dynamic = 'force-dynamic';

export default async function SessionPage({ params }: { params: { id: string } }) {
  const session = await getSessionById(params.id);
  if (!session) notFound();

  const categories = await getCategories();
  const categoryName = categories.find((c) => c.id === session.category_id)?.name ?? 'Session';

  return (
    <div className="mx-auto max-w-2xl">
      <CoverArt title={session.title} paletteSeed={session.category_id} className="h-64 w-full rounded-2xl" />
      <div className="mt-5 flex items-center gap-2 text-xs text-brand">
        <span>{categoryName}</span>
        <span aria-hidden>·</span>
        <span>{formatMinutes(session.duration)}</span>
        {session.is_premium && <span className="text-amber-300">· Premium</span>}
      </div>
      <h1 className="mt-2 text-3xl font-bold text-white">{session.title}</h1>
      <p className="mt-3 text-slate-300">{session.description}</p>

      <div className="mt-6">
        <PlayButton session={session} label="Play session" />
      </div>

      <p className="mt-8 text-xs text-slate-500">For educational purposes; not medical advice.</p>
    </div>
  );
}
