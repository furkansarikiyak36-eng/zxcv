import { notFound } from 'next/navigation';
import { getProgramResolved } from '@/lib/data';
import ProgramDetail from '@/components/ProgramDetail';

export const dynamic = 'force-dynamic';

export default async function ProgramPage({ params }: { params: { id: string } }) {
  const program = await getProgramResolved(params.id);
  if (!program) notFound();
  return <ProgramDetail program={program} />;
}
