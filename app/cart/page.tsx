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
 const [paymentMode,setPaymentMode]=useState<'advance'|'full'>('advance');
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch{setItems([])}},[]);
 function save(next:Item[]){setItems(next);localStorage.setItem(KEY,JSON.stringify(next))}
 function update(index:number,patch:Partial<Item>){save(items.map((x,i)=>i===index?{...x,...patch}:x))}
 const total=useMemo(()=>items.reduce((sum,x)=>sum+x.price*x.quantity,0),[items]);
 const advance=Math.round(total*10)/100; const amountToPay=paymentMode==='full'?total:advance; const dueAtVenue=total-amountToPay;
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(submitting||items.length===0)return;
  const cleanName=name.trim();
  const phoneDigits=phone.replace(/\\D/g,'');
  const firstInvalidField = !cleanName || cleanName.length < 2
    ? document.getElementById('cart-name')
    : phoneDigits.length < 10 || phoneDigits.length > 13
      ? document.getElementById('cart-phone')
      : email.trim() && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim())
        ? document.getElementById('cart-email')
        : null;
  if(firstInvalidField){
   setCheckoutError(!cleanName || cleanName.length < 2
    ? 'Please enter your full name.'
    : phoneDigits.length < 10 || phoneDigits.length > 13
      ? 'Please enter a valid mobile number.'
      : 'Please enter a valid email address.');
   firstInvalidField.scrollIntoView({behavior:'smooth',block:'center'});
   (firstInvalidField as HTMLInputElement).focus({preventScroll:true});
   return;
  }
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
   const response=await fetch('/api/payments/phonepe/create-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items,name,phone,email,notes,paymentMode})});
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
  <section className="inner-hero cart-hero"><p className="kicker">JUMPING.IN · BOOKING</p><h1>Complete your <em>booking.</em></h1><p>Choose your activity details, add guest information and secure your adventure.</p></section>
  <section className="cart-content">
   {items.length>0&&<div className="checkout-progress" aria-label="Checkout progress"><div className="checkout-progress-step is-active"><span>01</span><b>Adventure details</b></div><i/><div className="checkout-progress-step is-active"><span>02</span><b>Secure payment</b></div><i/><div className="checkout-progress-step"><span>03</span><b>Confirmation</b></div></div>}
   {items.length===0?<div className="cart-empty"><h2>Your cart is waiting for an adventure.</h2><p>Explore bungee jumps and rafting routes to add your experiences.</p><Link className="primary-button" href="/#experiences">Explore experiences ↗</Link></div>:<form id="cart-checkout-form" className="checkout-form" onSubmit={submit} noValidate>
    <div className="cart-layout">
     <div className="cart-main-column">
      <div className="cart-items">
       <div className="cart-section-heading"><div><p className="checkout-eyebrow">01 / YOUR ACTIVITIES</p><h2>Your selected experiences</h2><p className="checkout-section-hint">Review your activities and choose a date and time for each.</p></div><span>{items.length} {items.length===1?'experience':'experiences'}</span></div>
       {items.map((item,i)=><article className="cart-item" key={item.id}>
        <div className="cart-item-top"><div><h3>{item.name}</h3>{item.detail&&<p>{item.detail}</p>}<strong>{money(item.price)} <small>per person / package</small></strong></div><button type="button" className="cart-remove" onClick={()=>save(items.filter((_,j)=>j!==i))}>Remove</button></div>
        <div className="cart-item-controls">
         <label>Participants<select value={item.quantity} onChange={e=>update(i,{quantity:Number(e.target.value)})}>{Array.from({length:20},(_,j)=>j+1).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
         <label>Preferred date<input form="cart-checkout-form" type="date" required min={new Date().toISOString().slice(0,10)} value={item.date||''} onChange={e=>update(i,{date:e.target.value})}/></label>
         {isCombo(item.id)?<><label>Bungee time<select form="cart-checkout-form" required value={item.bungeeTime||''} onChange={e=>update(i,{bungeeTime:e.target.value})}><option value="">Choose time</option>{BUNGEE_TIMES.map(t=><option key={t}>{t}</option>)}</select></label><label>Rafting departure<select form="cart-checkout-form" required value={item.raftingTime||''} onChange={e=>update(i,{raftingTime:e.target.value})}><option value="">Choose slot</option>{RAFTING_TIMES.map(t=><option key={t}>{t}</option>)}</select></label></>:<label>{isRafting(item.id)?'Rafting departure':'Activity time'}<select form="cart-checkout-form" required value={item.time||''} onChange={e=>update(i,{time:e.target.value})}><option value="">Choose a time</option>{(isRafting(item.id)?RAFTING_TIMES:BUNGEE_TIMES).map(t=><option key={t}>{t}</option>)}</select></label>}
        </div>
        <div className="cart-line-total"><span>Experience subtotal</span><strong>{money(item.price*item.quantity)}</strong></div>
       </article>)}
       <Link className="cart-continue" href="/#experiences">＋ Add another experience</Link>
      </div>
      <section className="checkout-customer-section">
       <div className="checkout-section-title"><span>02</span><div><h3>Guest details</h3><p>Enter the contact details for your booking confirmation.</p></div></div>
       <div className="checkout-fields-grid">
        <label htmlFor="cart-name">Full name<input id="cart-name" required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name"/></label>
        <label htmlFor="cart-phone">Mobile number<input id="cart-phone" required type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210"/></label>
        <label className="checkout-field-full" htmlFor="cart-email">Email address <span>· optional</span><input id="cart-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
        <label className="checkout-field-full" htmlFor="cart-notes">Special requests <span>· optional</span><textarea id="cart-notes" rows={2} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Participant details or anything our team should know"/></label>
       </div>
      </section>
     </div>
     <aside className="cart-checkout">
      <div className="checkout-card-heading"><p className="checkout-eyebrow">BOOKING TOTAL</p><span className="checkout-lock">SECURE CHECKOUT</span></div>
      <h2>Booking summary</h2>
      <p className="checkout-intro">Choose how much you’d like to pay now. The balance can be paid at the activity location.</p>
      <div className="checkout-total-row"><span>Total booking value</span><strong>{money(total)}</strong></div>
      <div className="checkout-payment-choice" role="group" aria-label="Choose payment amount">
       <button type="button" className={paymentMode==='advance'?'is-selected':''} aria-pressed={paymentMode==='advance'} onClick={()=>setPaymentMode('advance')}>
        <span className="checkout-choice-radio" aria-hidden="true"/><span className="checkout-choice-copy"><b>Pay 10% advance</b><small>Remaining 90% at the activity location</small></span><strong>{money(advance)}</strong>
       </button>
       <button type="button" className={paymentMode==='full'?'is-selected':''} aria-pressed={paymentMode==='full'} onClick={()=>setPaymentMode('full')}>
        <span className="checkout-choice-radio" aria-hidden="true"/><span className="checkout-choice-copy"><b>Pay full amount</b><small>Complete your payment online now</small></span><strong>{money(total)}</strong>
       </button>
      </div>
      <div className="checkout-payment-card">
       <div className="checkout-pay-now"><div><span>{paymentMode==='full'?'Pay online in full':'Pay online now'}</span><small>{paymentMode==='full'?'100% payment':'10% advance'}</small></div><strong>{money(amountToPay)}</strong></div>
       <div className="checkout-pay-later"><div><span>Pay at the activity location</span><small>{paymentMode==='full'?'No balance remaining':'Remaining 90%'}</small></div><strong>{money(dueAtVenue)}</strong></div>
      </div>
      <div className="checkout-methods"><span>PAYMENT SECURED BY</span><div><b>PhonePe</b><i>UPI</i><i>Credit / Debit cards</i><i>Net banking</i></div></div>
      <div className="checkout-assurance"><span>✓</span><p>You'll be redirected to PhonePe's secure payment page. Your booking is confirmed after payment verification and availability checks.</p></div>
      {checkoutError&&<p className="cart-checkout-error" role="alert">{checkoutError}</p>}
      <button className="product-book-cta checkout-pay-button" type="submit" disabled={submitting}>{submitting?'Connecting to PhonePe…':'Pay '+money(amountToPay)+(paymentMode==='full'?' in full':' advance') } <span aria-hidden="true">↗</span></button>
      <p className="booking-secure-note">By continuing, you agree to the booking and cancellation terms.</p>
      <a className="checkout-whatsapp" href="https://wa.me/917889587969?text=Hello%20Jumping.in%2C%20I%20would%20like%20to%20enquire%20about%20a%20booking." target="_blank" rel="noreferrer">Need help? Chat with our team on WhatsApp ↗</a>
     </aside>
    </div>
   </form>}
  </section>
 </main>;
}
