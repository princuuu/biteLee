'use client';

import { useEffect, useMemo, useState } from 'react';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';
import { GoogleLoginButton } from '@/components/auth/GoogleLoginButton'; // adjust path if different

export function AuthPanel() {
  const [mode, setMode] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sessionReady, setSessionReady] = useState(false);

  const canUseAuth = useMemo(() => isSupabaseConfigured && supabase, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSessionReady(Boolean(data.session));
    });
  }, []);

  const handleEmailSignIn = async () => {
    if (!supabase) {
      setError('Add Supabase URL and anon key to enable login.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    const { error: signInError } = await supabase.auth.signInWithOtp({ email });
    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    setMessage('Check your inbox for a magic link.');
  };

  const handlePhoneSignIn = async () => {
    if (!supabase) {
      setError('Add Supabase URL and anon key to enable login.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    const { error: signInError } = await supabase.auth.signInWithOtp({ phone });
    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    setMessage('A verification code was sent to your phone.');
  };

  const handleVerifyOtp = async () => {
    if (!supabase) {
      setError('Add Supabase URL and anon key to enable login.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    const { error: verifyError } = await supabase.auth.verifyOtp({ phone, token: otp, type: 'sms' });
    setLoading(false);

    if (verifyError) {
      setError(verifyError.message);
      return;
    }

    setSessionReady(true);
    setMessage('Phone login successful.');
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSessionReady(false);
    setMessage('Signed out.');
  };

  if (!canUseAuth) {
    return (
      <div className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-5 text-sm text-neutral-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-orange-400" />
          Supabase login is not configured yet. Add your project URL and anon key in the environment to enable login.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-white/10 bg-neutral-900/80 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Secure access</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Login to save your plan</h3>
        </div>
        <div className="rounded-full border border-orange-500/20 bg-orange-500/10 p-2 text-orange-300">
          <ShieldCheck className="h-4 w-4" />
        </div>
      </div>

      {sessionReady ? (
        <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <p className="font-medium">You are signed in.</p>
          <p className="mt-2">Your nutrition plan and cart can be synced once your Supabase project is connected.</p>
          <button onClick={handleSignOut} className="mt-3 rounded-full bg-neutral-950/70 px-3 py-2 text-sm text-white">
            Sign out
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <GoogleLoginButton />

          <div className="flex items-center gap-3 text-xs text-neutral-500">
            <span className="h-px flex-1 bg-white/10" />
            or
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <div className="flex gap-2 rounded-full border border-white/10 bg-neutral-950/70 p-1">
            <button onClick={() => setMode('email')} className={`flex-1 rounded-full px-3 py-2 text-sm ${mode === 'email' ? 'bg-orange-500 text-white' : 'text-neutral-300'}`}>
              <span className="flex items-center justify-center gap-2"><Mail className="h-4 w-4" /> Email</span>
            </button>
            <button onClick={() => setMode('phone')} className={`flex-1 rounded-full px-3 py-2 text-sm ${mode === 'phone' ? 'bg-orange-500 text-white' : 'text-neutral-300'}`}>
              <span className="flex items-center justify-center gap-2"><Phone className="h-4 w-4" /> Phone</span>
            </button>
          </div>

          {mode === 'email' ? (
            <div className="space-y-3">
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-2xl border border-white/10 bg-neutral-950/70 px-3 py-2 text-sm text-white outline-none" />
              <button onClick={handleEmailSignIn} disabled={loading} className="w-full rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-60">
                {loading ? 'Sending...' : 'Send magic link'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className="w-full rounded-2xl border border-white/10 bg-neutral-950/70 px-3 py-2 text-sm text-white outline-none" />
              <button onClick={handlePhoneSignIn} disabled={loading} className="w-full rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-60">
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
              <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP" className="w-full rounded-2xl border border-white/10 bg-neutral-950/70 px-3 py-2 text-sm text-white outline-none" />
              <button onClick={handleVerifyOtp} disabled={loading} className="w-full rounded-full border border-white/10 bg-neutral-950/70 px-4 py-2 text-sm font-medium text-white disabled:opacity-60">
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </div>
          )}

          {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        </div>
      )}
    </div>
  );
}
