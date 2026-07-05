import { NextResponse, type NextRequest } from 'next/server';

const PROTECTED = ['/coach', '/settings'];

/**
 * Edge-safe middleware with zero heavy dependencies.
 * - Skeleton/default (no Supabase): does nothing, everything is open.
 * - With Supabase: keeps unauthenticated users out of protected UI by checking
 *   for the presence of a Supabase auth cookie. This is a UI gate only — real
 *   authentication and data access are still enforced server-side and by RLS.
 */
export function middleware(request: NextRequest) {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
  if (!configured) return NextResponse.next();

  const path = request.nextUrl.pathname;
  if (!PROTECTED.some((p) => path.startsWith(p))) return NextResponse.next();

  const hasSession = request.cookies
    .getAll()
    .some((c) => c.name.startsWith('sb-') && c.name.includes('auth-token'));

  if (!hasSession) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icons|sample-content|manifest.json|api).*)'],
};
