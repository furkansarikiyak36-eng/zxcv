import Link from 'next/link';
import { appConfig } from '@/lib/config';
import { Button } from '@/components/ui/Button';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 h-14 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex h-full max-w-screen-lg items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-brand">
          {appConfig.name}
        </Link>
        <div className="flex items-center gap-3 text-sm text-slate-300 sm:gap-5">
          <Link href="/browse" className="hover:text-white">Browse</Link>
          <Link href="/programs" className="hover:text-white">Plans</Link>
          <Link href="/login"><Button size="sm">Start free</Button></Link>
        </div>
      </nav>
    </header>
  );
}
