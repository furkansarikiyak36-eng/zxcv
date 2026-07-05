'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import AuthNotice from '@/components/AuthNotice';

export default function LoginPage() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setError(error.message);
    else window.location.href = '/browse';
  };

  return (
    <div className="mx-auto max-w-sm space-y-4 pt-10">
      <h1 className="text-2xl font-bold text-white">Sign in</h1>
      {!supabase && <AuthNotice />}
      <Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!supabase} />
      <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={!supabase} />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <Button className="w-full" onClick={login} disabled={!supabase || loading}>
        {loading ? 'Signing in…' : 'Sign in'}
      </Button>
      <div className="flex justify-between text-sm text-slate-400">
        <Link href="/forgot-password" className="hover:text-white">Forgot password</Link>
        <Link href="/register" className="hover:text-white">Create account</Link>
      </div>
    </div>
  );
}
