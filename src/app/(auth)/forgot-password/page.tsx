'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabaseBrowser } from '@/lib/supabase/client';
import { appConfig } from '@/lib/config';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import AuthNotice from '@/components/AuthNotice';

export default function ForgotPasswordPage() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const reset = async () => {
    if (!supabase) return;
    setLoading(true);
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${appConfig.url}/login`,
    });
    setLoading(false);
    setMessage('If that email exists, a reset link is on its way.');
  };

  return (
    <div className="mx-auto max-w-sm space-y-4 pt-10">
      <h1 className="text-2xl font-bold text-white">Reset password</h1>
      {!supabase && <AuthNotice />}
      <Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!supabase} />
      {message && <p className="text-sm text-emerald-400">{message}</p>}
      <Button className="w-full" onClick={reset} disabled={!supabase || loading}>
        {loading ? 'Sending…' : 'Send reset link'}
      </Button>
      <p className="text-sm text-slate-400">
        <Link href="/login" className="text-brand hover:underline">Back to sign in</Link>
      </p>
    </div>
  );
}
