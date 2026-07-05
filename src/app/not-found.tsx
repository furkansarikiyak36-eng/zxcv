import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <h1 className="text-2xl font-bold text-white">Not found</h1>
      <p className="mt-2 text-slate-400">That page or session doesn&apos;t exist.</p>
      <Link href="/browse" className="mt-4 inline-block text-brand hover:underline">
        Back to Browse
      </Link>
    </div>
  );
}
