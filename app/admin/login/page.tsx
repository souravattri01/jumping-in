'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '../../../lib/supabase/client';

export default function AdminLogin(){
 const router=useRouter(); const supabase=createClient();
 const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false); const [error,setError]=useState(''); const [notice,setNotice]=useState('');
 async function sendRecovery(){setError('');setNotice('');if(!email.trim()){setError('Enter your account email first.');return;}setBusy(true);const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+'/auth/confirm'});if(error)setError(error.message);else setNotice('Password reset email sent. Open the newest email and follow its link to set a new password.');setBusy(false);}
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError('');const {error}=await supabase.auth.signInWithPassword({email,password});if(error){setError(error.message);setBusy(false);return;}router.replace('/admin');router.refresh();}
 return <main className="tf-admin-login"><form className="tf-admin-login-card" onSubmit={submit}><Link href="/" className="tf-admin-brand">JUMPING<span>.IN</span><small>CONTROL CENTRE</small></Link><span className="tf-admin-kicker">STAFF ACCESS</span><h1>Welcome back.</h1><p>Sign in with your authorized Jumping.in staff account.</p><label>Email address<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>{error&&<div className="tf-admin-error">{error}</div>}{notice&&<div className="tf-admin-success">{notice}</div>}<button type="submit" disabled={busy}>{busy?'Signing in…':'Sign in securely'}</button><button type="button" onClick={sendRecovery} disabled={busy} style={{background:'transparent',color:'#222',border:0,padding:'8px 0',textDecoration:'underline',cursor:'pointer'}}>Forgot password?</button><small>Access is restricted to approved staff accounts.</small></form></main>;
}
