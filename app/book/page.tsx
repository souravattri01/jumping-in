'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function BookPage() {
  const [experience,setExperience]=useState(()=>{if(typeof window==='undefined')return '230-Metre Bungee — ₹5,499';const selected=new URLSearchParams(window.location.search).get('experience');if(selected==='55-metre-bungee-jump')return 'Bungee Jumping in Rishikesh — Solo ₹2,200 / Couple ₹3,999';if(selected==='bungee-rafting-combo')return 'Bungee + 16 KM River Rafting Combo — ₹3,999';return '230-Metre Bungee — ₹5,499';});
  const [date,setDate]=useState('');
  const [people,setPeople]=useState('1');
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [email,setEmail]=useState('');
  const [notes,setNotes]=useState('');
  const [sent,setSent]=useState(false);
  function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    const msg=['Hello Jumping.in, I would like to request an adventure booking.','Experience: '+experience,'Preferred date: '+date,'Participants: '+people,'Name: '+name,'Phone: '+phone,'Email: '+email,'Additional details: '+(notes||'None'),'Please confirm availability, eligibility, final price and payment instructions.'].join('\n');
    setSent(true);
    window.open('https://wa.me/917889587969?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
  }
  return <main><header className="site-header"><Link href="/" className="wordmark">JUMPING<span>.</span><i>IN</i></Link><nav><Link href="/#experiences">Experiences</Link><Link href="/safety">Safety</Link></nav><Link className="header-book" href="/">Back to home ↗</Link></header>
  <section className="inner-hero"><p className="kicker">LET’S PLAN YOUR LEAP</p><h1>REQUEST<br/><em>YOUR JUMP.</em></h1><p>Share your preferred date and details. For Bungee Jumping in Rishikesh, mention whether you want the solo or couple package. For the combo, select Bungee + 16 KM River Rafting. Our booking team will confirm availability and the next steps.</p></section>
  <section className="content-page"><div className="booking-layout"><form className="booking-form" onSubmit={submit}><h2 style={{marginTop:0}}>Booking enquiry</h2><label htmlFor="experience">Choose experience</label><select id="experience" value={experience} onChange={e=>setExperience(e.target.value)}><option>230-Metre Bungee — ₹5,499</option><option>Bungee Jumping in Rishikesh — Solo ₹2,200 / Couple ₹3,999</option><option>Bungee + 16 KM River Rafting Combo — ₹3,999</option></select><label htmlFor="date">Preferred date</label><input id="date" type="date" required min={new Date().toISOString().slice(0,10)} value={date} onChange={e=>setDate(e.target.value)}/><label htmlFor="people">Number of participants</label><select id="people" value={people} onChange={e=>setPeople(e.target.value)}>{[1,2,3,4,5,6,7,8,9,10].map(n=><option key={n}>{n}</option>)}</select><label htmlFor="name">Full name</label><input id="name" required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/><label htmlFor="phone">Mobile number</label><input id="phone" required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91"/><label htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><label htmlFor="notes">Anything we should know? (optional)</label><textarea id="notes" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Questions or participant details"/><button className="btn btn-orange" type="submit">Send booking request ↗</button>{sent&&<p role="status">Your WhatsApp booking request has been prepared. Please send it in WhatsApp to complete the enquiry.</p>}</form><aside className="booking-aside"><p className="kicker">BEFORE YOU SEND</p><h3>Your slot is not confirmed yet.</h3><p>This form sends an enquiry to our booking team on WhatsApp. We will check the operator’s live availability, participant eligibility, final price and applicable terms with you.</p><p><b>Need help?</b></p><p><a href="tel:+917889587969">+91 78895 87969</a><br/><a href="mailto:indiajumping.in@gmail.com">indiajumping.in@gmail.com</a></p><p>Read the <Link href="/safety">safety information</Link> before requesting a booking.</p></aside></div></section></main>;
}
