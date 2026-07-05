export default function AuthNotice() {
  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
      <p className="font-medium">Accounts are disabled in skeleton mode.</p>
      <p className="mt-1 text-amber-200/80">
        Add your Supabase keys to <code>.env.local</code> and set{' '}
        <code>NEXT_PUBLIC_DATA_SOURCE=supabase</code> to enable sign-in. See the README.
      </p>
    </div>
  );
}
