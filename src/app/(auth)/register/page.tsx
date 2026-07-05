'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import AuthNotice from '@/components/AuthNotice';

export default function RegisterPage() {
  const supabase = supabaseBrowser();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const register = async () => {
    if (!supabase) return;
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    setLoading(false);
    if (error) setError(error.message);
    else setMessage('Check your email to confirm your account, then sign in.');
  };

  return (
    <div className="mx-auto max-w-sm space-y-4 pt-10">
      <h1 className="text-2xl font-bold text-white">Create account</h1>
      {!supabase && <AuthNotice />}
      <Input placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} disabled={!supabase} />
      <Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!supabase} />
      <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={!supabase} />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      {message && <p className="text-sm text-emerald-400">{message}</p>}
      <Button className="w-full" onClick={register} disabled={!supabase || loading}>
        {loading ? 'Creating…' : 'Create account'}
      </Button>
      <p className="text-sm text-slate-400">
        Already have an account?{' '}
        <Link href="/login" className="text-brand hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
