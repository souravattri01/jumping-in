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
 const advance=Math.round(total*10)/100; const dueAtVenue=total-advance;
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
   {items.length>0&&<div className="checkout-progress" aria-label="Checkout progress"><div className="checkout-progress-step is-active"><span>01</span><b>Adventure details</b></div><i/><div className="checkout-progress-step is-active"><span>02</span><b>Secure payment</b></div><i/><div className="checkout-progress-step"><span>03</span><b>Confirmation</b></div></div>}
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
    <form id="cart-checkout-form" className="cart-checkout" onSubmit={submit}>
      <div className="checkout-card-heading"><div><p className="kicker">STEP 02 · SECURE CHECKOUT</p><span className="checkout-lock">ENCRYPTED PAYMENT</span></div><span className="checkout-step-number">02 / 03</span></div>
      <h2>Complete your booking.</h2>
      <p className="checkout-intro">Confirm your details and secure your adventure with a 10% advance.</p>
      <section className="checkout-summary-card" aria-label="Booking payment summary">
       <div className="cart-total"><span>Booking total</span><strong>{money(total)}</strong></div>
       <div className="payment-breakdown">
        <div className="payment-breakdown-row"><span><b>Pay online today</b><small>10% advance to confirm your request</small></span><strong>{money(advance)}</strong></div>
        <div className="payment-breakdown-row"><span><b>Pay at the activity location</b><small>Remaining 90% on your visit</small></span><strong>{money(dueAtVenue)}</strong></div>
        <div className="payment-breakdown-total"><span>Total booking value</span><strong>{money(total)}</strong></div>
       </div>
       <div className="checkout-methods"><span>PAY SECURELY WITH</span><div><b>PhonePe</b><i>UPI</i><i>Cards</i><i>Net banking</i></div></div>
      </section>
      <section className="checkout-customer-section">
       <div className="checkout-section-title"><span>01</span><div><h3>Your contact details</h3><p>We’ll use these details for your booking confirmation.</p></div></div>
       <div className="checkout-fields-grid">
        <label htmlFor="cart-name">Full name<input id="cart-name" required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name"/></label>
        <label htmlFor="cart-phone">Mobile number<input id="cart-phone" required type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210"/></label>
        <label className="checkout-field-full" htmlFor="cart-email">Email address <span>(optional)</span><input id="cart-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
        <label className="checkout-field-full" htmlFor="cart-notes">Additional details <span>(optional)</span><textarea id="cart-notes" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Participant details or questions"/></label>
       </div>
      </section>
      {checkoutError&&<p className="cart-checkout-error" role="alert">{checkoutError}</p>}
      <button className="product-book-cta checkout-pay-button" type="submit" disabled={submitting}>{submitting?'Connecting to PhonePe…':'Pay '+money(advance)+' advance ↗'}</button>
      <p className="booking-secure-note">Secure payment powered by PhonePe. Your remaining balance is payable at the activity location.</p>
      <a className="cart-continue checkout-whatsapp" href="https://wa.me/917889587969?text=Hello%20Jumping.in%2C%20I%20would%20like%20to%20enquire%20about%20a%20booking." target="_blank" rel="noreferrer">Prefer to enquire first? Chat on WhatsApp ↗</a>
     </form>
   </div>}
  </section>
 </main>;
}
