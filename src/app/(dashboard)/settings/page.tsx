'use client';

import { useSubscriptionStore } from '@/lib/store/subscriptionStore';
import { appConfig } from '@/lib/config';
import { Button } from '@/components/ui/Button';

const PLANS = [
  { tier: 'free' as const, name: 'Free', price: '$0', perks: 'Short daily sessions (1–5 min) · every weekly plan · progress tracking' },
  { tier: 'premium' as const, name: 'Premium', price: '$8/mo', perks: '10-minute deep-dive sessions · full library · everything in Free' },
];

export default function SettingsPage() {
  const tier = useSubscriptionStore((s) => s.tier);
  const setTier = useSubscriptionStore((s) => s.setTier);

  return (
    <div className="mx-auto max-w-lg space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-sm text-slate-400">{appConfig.name}</p>
      </div>

      <section>
        <h2 className="text-lg font-semibold text-white">Plan</h2>
        <p className="mb-3 text-xs text-slate-500">
          Subscription is a stub — this toggle simulates upgrade so you can test premium gating.
          Wire it to your checkout provider for production.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {PLANS.map((p) => (
            <div
              key={p.tier}
              className={`rounded-xl border p-4 ${
                tier === p.tier ? 'border-brand bg-brand/10' : 'border-white/10 bg-slate-900'
              }`}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-medium text-white">{p.name}</span>
                <span className="text-sm text-slate-300">{p.price}</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{p.perks}</p>
              <Button
                variant={tier === p.tier ? 'outline' : 'default'}
                size="sm"
                className="mt-3 w-full"
                onClick={() => setTier(p.tier)}
                disabled={tier === p.tier}
              >
                {tier === p.tier ? 'Current plan' : `Switch to ${p.name}`}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white">White-label</h2>
        <p className="mt-1 text-sm text-slate-400">
          App name: <code>.env.local → NEXT_PUBLIC_APP_NAME</code>. Brand color:{' '}
          <code>src/app/globals.css → --brand</code>.
        </p>
      </section>

      <p className="text-xs text-slate-500">For educational purposes; not medical advice.</p>
    </div>
  );
}
