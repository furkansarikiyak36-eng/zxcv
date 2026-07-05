import BrowseClient from '@/components/BrowseClient';
import { getSessions, getCategories } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function BrowsePage() {
  const [sessions, categories] = await Promise.all([getSessions(), getCategories()]);
  return <BrowseClient sessions={sessions} categories={categories} />;
}
