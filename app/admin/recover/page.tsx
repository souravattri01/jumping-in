'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '../../../lib/supabase/client';

export default function RecoverAccountPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('email');
    if (value) setEmail(value);
  }, []);

  async function verify(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: token.trim(),
      type: 'recovery',
    });
    if (verifyError) {
      setError(verifyError.message);
      setBusy(false);
      return;
    }
    router.replace('/admin/reset-password');
  }

  return (
    <main className="tf-admin-login">
      <form className="tf-admin-login-card" onSubmit={verify}>
        <Link href="/" className="tf-admin-brand">JUMPING<span>.IN</span><small>CONTROL CENTRE</small></Link>
        <span className="tf-admin-kicker">ACCOUNT SECURITY</span>
        <h1>Verify your reset code.</h1>
        <p>Open the latest password-reset email, then enter the 6-digit code below. You can copy the code without opening a tracked email link.</p>
        <label>Email address
          <input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" />
        </label>
        <label>8-digit recovery code
          <input type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{8}" maxLength={8} required value={token} onChange={e => setToken(e.target.value.replace(/\D/g, '').slice(0, 8))} placeholder="123456" />
        </label>
        {error && <div className="tf-admin-error">{error}</div>}
        <button type="submit" disabled={busy || token.length !== 8}>{busy ? 'Verifying…' : 'Verify code'}</button>
        <small><Link href="/admin/login">Return to staff sign in</Link></small>
      </form>
    </main>
  );
}
