'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '../../../lib/supabase/client';

export default function ResetPasswordPage() {
  const router = useRouter();
  const supabase = createClient();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    if (password.length < 8) { setError('Use at least 8 characters for your password.'); return; }
    if (password !== confirm) { setError('The passwords do not match.'); return; }
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) { setError(updateError.message); setBusy(false); return; }
    setMessage('Your password has been updated. You can now sign in to the control centre.');
    setBusy(false);
    window.setTimeout(() => router.replace('/admin/login?password_updated=1'), 1200);
  }

  return <main className="tf-admin-login"><form className="tf-admin-login-card" onSubmit={submit}>
    <Link href="/" className="tf-admin-brand">JUMPING<span>.IN</span><small>CONTROL CENTRE</small></Link>
    <span className="tf-admin-kicker">ACCOUNT SECURITY</span>
    <h1>Set a new password.</h1>
    <p>Choose a secure password for your Jumping.in staff account.</p>
    <label>New password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
    <label>Confirm password<input type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Enter it again"/></label>
    {error && <div className="tf-admin-error">{error}</div>}
    {message && <div className="tf-admin-success">{message}</div>}
    <button type="submit" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button>
    <small><Link href="/admin/login">Return to staff sign in</Link></small>
  </form></main>;
}
