'use client';


import Image from 'next/image';
import Link from 'next/link';
import { useEffect,useMemo,useState } from 'react';

type Item={id:string;name:string;price:number;detail?:string;quantity:number;date?:string;time?:string;bungeeTime?:string;raftingTime?:string};
const KEY='jumping-in-cart';
const BUNGEE_TIMES=['09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM','07:00 PM','08:00 PM'];
const RAFTING_TIMES=['08:30 AM','11:00 AM','02:30 PM'];
const money=(n:number)=>'₹'+n.toLocaleString('en-IN');
const isCombo=(id:string)=>id==='bungee-rafting-combo';
const isRafting=(id:string)=>id.startsWith('rafting-');
const isBungee=(id:string)=>id.startsWith('bungee-')&&!isCombo(id);

export default function CartPage(){
 const [items,setItems]=useState<Item[]>([]);
 const [submitting,setSubmitting]=useState(false); const [checkoutError,setCheckoutError]=useState('');
 const [name,setName]=useState('');const [phone,setPhone]=useState('');const [email,setEmail]=useState('');const [notes,setNotes]=useState('');
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch{setItems([])}},[]);
 function save(next:Item[]){setItems(next);localStorage.setItem(KEY,JSON.stringify(next))}
 function update(index:number,patch:Partial<Item>){save(items.map((x,i)=>i===index?{...x,...patch}:x))}
 const total=useMemo(()=>items.reduce((sum,x)=>sum+x.price*x.quantity,0),[items]);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(submitting||items.length===0)return;
  const invalidIndex=items.findIndex(item=>{
   if(!item.date||item.date<new Date().toISOString().slice(0,10))return true;
   if(isCombo(item.id))return !item.bungeeTime||!item.raftingTime;
   return !item.time;
  });
  if(invalidIndex!==-1){
   setCheckoutError('Payment has not started because an activity date or time is missing. Complete the highlighted date and time fields, then click Proceed to Payment again.');
   const firstItem=document.querySelectorAll('.cart-item')[invalidIndex] as HTMLElement|undefined;
   firstItem?.scrollIntoView({behavior:'smooth',block:'center'});
   const missing=firstItem?.querySelector('input[type=date]:invalid,select:invalid') as HTMLElement|null;
   missing?.focus({preventScroll:true});
   return;
  }
  setSubmitting(true);setCheckoutError('');
  try{
   const response=await fetch('/api/payments/phonepe/create-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items,name,phone,email,notes})});
   const data=await response.json();
   if(!response.ok||!data.redirectUrl)throw new Error(data.error||'Unable to start secure checkout. Please try again.');
   window.location.assign(data.redirectUrl);
  }catch(error){
   setCheckoutError(error instanceof Error?error.message:'Unable to start payment. Please try again.');
   setSubmitting(false);
  }
 }
 return <main className="cart-page">
  <header className="site-header"><Link href="/" className="wordmark"><Image src="/images/jumping-logo.webp" alt="Jumping.in" width={180} height={52} className="brand-logo"/></Link><nav><Link href="/#experiences">Experiences</Link><Link href="/experiences/rafting">Rafting</Link><Link href="/safety">Safety</Link></nav><Link href="/cart" className="header-cart-icon" aria-label="Open shopping cart" title="Cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg></Link></header>
  <section className="inner-hero cart-hero"><p className="kicker">YOUR ADVENTURE PLAN</p><h1>YOUR CART.<br/><em>YOUR DAY.</em></h1><p>Add multiple experiences, choose the date and select a time that matches each activity's operating schedule.</p></section>
  <section className="cart-content">
   {items.length===0?<div className="cart-empty"><h2>Your cart is waiting for an adventure.</h2><p>Explore bungee jumps and rafting routes to add your experiences.</p><Link className="primary-button" href="/#experiences">Explore experiences ↗</Link></div>:<div className="cart-layout">
    <div className="cart-items"><div className="cart-section-heading"><h2>Selected experiences</h2><span>{items.length} {items.length===1?'item':'items'}</span></div>
     {items.map((item,i)=><article className="cart-item" key={item.id}>
      <div className="cart-item-top"><div><h3>{item.name}</h3>{item.detail&&<p>{item.detail}</p>}<strong>{money(item.price)} <small>per person / package</small></strong></div><button type="button" className="cart-remove" onClick={()=>save(items.filter((_,j)=>j!==i))}>Remove</button></div>
      <div className="cart-item-controls">
       <label>Quantity<select value={item.quantity} onChange={e=>update(i,{quantity:Number(e.target.value)})}>{Array.from({length:20},(_,j)=>j+1).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
       <label>Preferred date<input form="cart-checkout-form" type="date" required min={new Date().toISOString().slice(0,10)} value={item.date||''} onChange={e=>update(i,{date:e.target.value})}/></label>
       {isCombo(item.id)?<><label>Bungee time · 9 AM–8 PM<select form="cart-checkout-form" required value={item.bungeeTime||''} onChange={e=>update(i,{bungeeTime:e.target.value})}><option value="">Choose bungee time</option>{BUNGEE_TIMES.map(t=><option key={t}>{t}</option>)}</select></label><label>Rafting slot<select form="cart-checkout-form" required value={item.raftingTime||''} onChange={e=>update(i,{raftingTime:e.target.value})}><option value="">Choose rafting slot</option>{RAFTING_TIMES.map(t=><option key={t}>{t}</option>)}</select></label></>:<label>{isRafting(item.id)?'Rafting slot · fixed departures':'Bungee time · 9 AM–8 PM'}<select form="cart-checkout-form" required value={item.time||''} onChange={e=>update(i,{time:e.target.value})}><option value="">Choose a time</option>{(isRafting(item.id)?RAFTING_TIMES:BUNGEE_TIMES).map(t=><option key={t}>{t}</option>)}</select></label>}
      </div>
      <div className="cart-line-total">Item total <strong>{money(item.price*item.quantity)}</strong></div>
     </article>)}
     <Link className="cart-continue" href="/#experiences">＋ Add another experience</Link>
    </div>
    <form id="cart-checkout-form" className="cart-checkout" onSubmit={submit}><p className="kicker">SECURE CHECKOUT</p><h2>Almost there.</h2><div className="cart-total"><span>Estimated total</span><strong>{money(total)}</strong></div><p className="cart-note">Pay securely through PhonePe using UPI, cards or other payment methods shown at checkout. Your selected activity slots remain subject to confirmation by the booking team.</p><label htmlFor="cart-name">Full name</label><input id="cart-name" required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/><label htmlFor="cart-phone">Mobile number</label><input id="cart-phone" required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91"/><label htmlFor="cart-email">Email (optional)</label><input id="cart-email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><label htmlFor="cart-notes">Additional details (optional)</label><textarea id="cart-notes" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Participant details or questions"/>{checkoutError&&<p className="cart-checkout-error" role="alert">{checkoutError}</p>}<button className="product-book-cta" type="submit" disabled={submitting}>{submitting?'Redirecting to PhonePe…':'Proceed to Payment ↗'}</button><p className="booking-secure-note">Secure payment powered by PhonePe. Booking confirmation follows operator availability checks.</p><a className="cart-continue" href="https://wa.me/917889587969?text=Hello%20Jumping.in%2C%20I%20would%20like%20to%20enquire%20about%20a%20booking." target="_blank" rel="noreferrer">Prefer to enquire first? Chat on WhatsApp ↗</a></form>
   </div>}
  </section>
 </main>;
}
