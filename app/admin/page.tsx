'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '../../lib/supabase/client';

type Booking = {
  id: string; booking_code: number; customer_id: string; customer_name: string; customer_phone: string;
  customer_city: string | null; booking_city: string | null; activity_name: string; activity_date: string;
  booking_date: string; booking_status: string; payment_status: string; booking_agent_id: string | null;
  total_amount: number; amount_paid: number; balance_amount: number; source: string | null;
};
type Staff = { user_id: string; full_name: string; role: string; is_active: boolean };
const money = (n: number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n||0));
const date = (s: string) => new Date(s).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});

export default function AdminPage() {
  const router = useRouter();
  const supabase = createClient();
  const [user,setUser] = useState<any>(null);
  const [profile,setProfile] = useState<Staff|null>(null);
  const [rows,setRows] = useState<Booking[]>([]);
  const [staff,setStaff] = useState<Staff[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [query,setQuery] = useState('');
  const [city,setCity] = useState('all');
  const [status,setStatus] = useState('all');
  const [payment,setPayment] = useState('all');
  const [agent,setAgent] = useState('all');
  const [from,setFrom] = useState('');
  const [to,setTo] = useState('');
  const [tab,setTab] = useState('overview');

  useEffect(()=>{ (async()=>{
    const {data:{user:u}} = await supabase.auth.getUser();
    if(!u){ router.replace('/admin/login'); return; }
    setUser(u);
    const {data:p,error:pe} = await supabase.from('staff_profiles').select('user_id,full_name,role,is_active').eq('user_id',u.id).maybeSingle();
    if(pe || !p || !p.is_active){ setError('Your account is not enabled as Jumping.in staff yet. Ask the Super Admin to activate your profile.'); setLoading(false); return; }
    setProfile(p as Staff);
    await load();
  })(); },[]);

  async function load(){
    setLoading(true); setError('');
    const {data,error:e} = await supabase.from('booking_financials').select('*').order('booking_date',{ascending:false}).limit(5000);
    if(e) setError(e.message); else setRows((data||[]) as Booking[]);
    const {data:s} = await supabase.from('staff_profiles').select('user_id,full_name,role,is_active').order('full_name');
    setStaff((s||[]) as Staff[]);
    setLoading(false);
  }
  const filtered = useMemo(()=>rows.filter(r=>{
    const q=query.trim().toLowerCase();
    const matchesQ=!q || [r.customer_name,r.customer_phone,String(r.booking_code),r.activity_name].some(v=>String(v||'').toLowerCase().includes(q));
    const matchesCity=city==='all' || (r.booking_city||r.customer_city||'Unknown')===city;
    const matchesStatus=status==='all'||r.booking_status===status;
    const matchesPayment=payment==='all'||r.payment_status===payment;
    const matchesAgent=agent==='all'||r.booking_agent_id===agent;
    const day=r.booking_date.slice(0,10);
    return matchesQ&&matchesCity&&matchesStatus&&matchesPayment&&matchesAgent&&(!from||day>=from)&&(!to||day<=to);
  }),[rows,query,city,status,payment,agent,from,to]);
  const cities=Array.from(new Set(rows.map(r=>r.booking_city||r.customer_city||'Unknown'))).sort();
  const total=filtered.filter(r=>r.booking_status!=='cancelled').reduce((a,r)=>a+Number(r.total_amount),0);
  const collected=filtered.reduce((a,r)=>a+Number(r.amount_paid),0);
  const outstanding=filtered.filter(r=>r.booking_status!=='cancelled').reduce((a,r)=>a+Number(r.balance_amount),0);
  const exportCsv=()=>{
    const cols=['booking_code','customer_name','customer_phone','customer_city','activity_name','activity_date','booking_date','booking_status','payment_status','total_amount','amount_paid','balance_amount'];
    const csv=[cols.join(','),...filtered.map(r=>cols.map(k=>JSON.stringify((r as any)[k]??'')).join(','))].join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'})); const a=document.createElement('a'); a.href=url;a.download='jumping-in-bookings.csv';a.click();URL.revokeObjectURL(url);
  };
  async function signOut(){await supabase.auth.signOut();router.replace('/admin/login');}
  if(loading) return <main className="tf-admin"><div className="tf-admin-loading">Loading your dashboard…</div></main>;
  if(error&&!profile) return <main className="tf-admin"><div className="tf-admin-login-card"><span className="tf-admin-kicker">JUMPING.IN · ADMIN</span><h1>Access pending</h1><p>{error}</p><button onClick={signOut}>Sign out</button></div></main>;
  return <main className="tf-admin">
    <aside className="tf-admin-side"><Link href="/" className="tf-admin-brand">JUMPING<span>.IN</span><small>CONTROL CENTRE</small></Link><nav>{[['overview','Overview'],['bookings','Bookings'],['customers','Customers'],['reports','Sales reports'],['team','Team']].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{label}</button>)}</nav><div className="tf-admin-user"><b>{profile?.full_name}</b><small>{profile?.role?.replace('_',' ')}</small><button onClick={signOut}>Sign out ↗</button></div></aside>
    <section className="tf-admin-main"><header className="tf-admin-top"><div><span className="tf-admin-kicker">JUMPING.IN / OPERATIONS</span><h1>{tab==='overview'?'Dashboard':tab==='reports'?'Sales reports':tab[0].toUpperCase()+tab.slice(1)}</h1></div><button className="tf-admin-refresh" onClick={load}>↻ Refresh data</button></header>
    {error&&<p className="tf-admin-error">{error}</p>}
    <div className="tf-admin-filters"><input placeholder="Search name, phone, booking ID, activity" value={query} onChange={e=>setQuery(e.target.value)}/><select value={city} onChange={e=>setCity(e.target.value)}><option value="all">All cities</option>{cities.map(c=><option key={c}>{c}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All booking statuses</option>{['inquiry','confirmed','checked_in','completed','cancelled','no_show'].map(x=><option key={x} value={x}>{x.replace('_',' ')}</option>)}</select><select value={payment} onChange={e=>setPayment(e.target.value)}><option value="all">All payment statuses</option>{['pending','partially_paid','paid','failed','refunded','cancelled'].map(x=><option key={x} value={x}>{x.replace('_',' ')}</option>)}</select><select value={agent} onChange={e=>setAgent(e.target.value)}><option value="all">All agents</option>{staff.map(s=><option key={s.user_id} value={s.user_id}>{s.full_name}</option>)}</select><input aria-label="From date" type="date" value={from} onChange={e=>setFrom(e.target.value)}/><input aria-label="To date" type="date" value={to} onChange={e=>setTo(e.target.value)}/><button onClick={()=>{setQuery('');setCity('all');setStatus('all');setPayment('all');setAgent('all');setFrom('');setTo('');}}>Clear</button></div>
    {tab==='overview'||tab==='reports'?<><div className="tf-admin-metrics"><article><small>BOOKING VALUE</small><strong>{money(total)}</strong><span>Filtered bookings, excluding cancelled</span></article><article><small>AMOUNT COLLECTED</small><strong>{money(collected)}</strong><span>Payments recorded as paid</span></article><article><small>OUTSTANDING</small><strong>{money(outstanding)}</strong><span>Remaining on active bookings</span></article><article><small>BOOKINGS</small><strong>{filtered.length}</strong><span>Matching records</span></article></div><div className="tf-admin-panel"><div className="tf-admin-panel-head"><div><h2>{tab==='reports'?'Sales by city':'Recent bookings'}</h2><p>Based on the filters above</p></div><button onClick={exportCsv}>Export CSV ↓</button></div>{tab==='reports'?<div className="tf-admin-table-wrap"><table><thead><tr><th>City</th><th>Bookings</th><th>Booking value</th><th>Collected</th><th>Balance</th></tr></thead><tbody>{Object.entries(filtered.reduce((acc:any,r)=>{const k=r.booking_city||r.customer_city||'Unknown';acc[k]??={count:0,total:0,paid:0,balance:0};acc[k].count++;acc[k].total+=Number(r.total_amount);acc[k].paid+=Number(r.amount_paid);acc[k].balance+=Number(r.balance_amount);return acc;},{})).map(([k,v]:any)=><tr key={k}><td>{k}</td><td>{v.count}</td><td>{money(v.total)}</td><td>{money(v.paid)}</td><td>{money(v.balance)}</td></tr>)}</tbody></table></div>:<BookingTable rows={filtered.slice(0,100)}/>}</div></>:null}
    {tab==='bookings'||tab==='customers'?<div className="tf-admin-panel"><div className="tf-admin-panel-head"><div><h2>{tab==='bookings'?'All bookings':'Customer booking records'}</h2><p>{filtered.length} matching records</p></div><button onClick={exportCsv}>Export CSV ↓</button></div><BookingTable rows={filtered}/></div>:null}
    {tab==='team'?<div className="tf-admin-panel"><div className="tf-admin-panel-head"><div><h2>Team access</h2><p>Staff accounts and assigned roles</p></div></div><div className="tf-admin-table-wrap"><table><thead><tr><th>Name</th><th>Role</th><th>Status</th></tr></thead><tbody>{staff.map(s=><tr key={s.user_id}><td>{s.full_name}</td><td>{s.role.replaceAll('_',' ')}</td><td>{s.is_active?'Active':'Disabled'}</td></tr>)}</tbody></table></div><p className="tf-admin-note">New staff accounts and role changes are provisioned securely by the Super Admin.</p></div>:null}
    </section>
  </main>;
}
function BookingTable({rows}:{rows:Booking[]}){return <div className="tf-admin-table-wrap"><table><thead><tr><th>Booking</th><th>Customer</th><th>Activity / date</th><th>City</th><th>Booking status</th><th>Payment</th><th>Total</th><th>Paid</th><th>Balance</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>#{r.booking_code}</td><td><b>{r.customer_name}</b><small>{r.customer_phone}</small></td><td>{r.activity_name}<small>{date(r.activity_date)}</small></td><td>{r.booking_city||r.customer_city||'—'}</td><td><span className="tf-admin-pill">{r.booking_status.replaceAll('_',' ')}</span></td><td>{r.payment_status.replaceAll('_',' ')}</td><td>{money(r.total_amount)}</td><td>{money(r.amount_paid)}</td><td>{money(r.balance_amount)}</td></tr>)}</tbody></table>{rows.length===0&&<p className="tf-admin-empty">No bookings match these filters yet.</p>}</div>}
