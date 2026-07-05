import Link from 'next/link';
import { appConfig } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-slate-950/60">
      <div className="mx-auto max-w-screen-lg px-4 py-8 text-sm text-slate-400">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between">
          <div>
            <p className="font-semibold text-brand">{appConfig.name}</p>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              Guided meditation & wellness. For educational purposes; not medical advice.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-xs">
            <Link href="/browse" className="hover:text-white">Browse</Link>
            <Link href="/programs" className="hover:text-white">Plans</Link>
            <Link href="/coach/upload" className="hover:text-white">For coaches</Link>
            <Link href="/settings" className="hover:text-white">Settings</Link>
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Use</Link>
          </nav>
        </div>
        <p className="mt-6 text-xs text-slate-600">
          © {new Date().getFullYear()} {appConfig.name}. Placeholder links — wire to your own pages.
        </p>
      </div>
    </footer>
  );
}
