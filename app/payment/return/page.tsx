'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

function PaymentReturnContent() {
  const params = useSearchParams();
  const orderId = params.get('orderId') || '';
  const [state, setState] = useState<'checking'|'COMPLETED'|'PENDING'|'FAILED'|'ERROR'>('checking');
  const [message, setMessage] = useState('');
  const [paymentInfo, setPaymentInfo] = useState<{paidAmount:number;totalAmount:number;balanceAmount:number}|null>(null);
  const money = (value:number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(value);

  useEffect(() => {
    let active = true;
    let attempts = 0;
    async function verify() {
      attempts += 1;
      try {
        const response = await fetch('/api/payments/phonepe/status?orderId=' + encodeURIComponent(orderId), { cache: 'no-store' });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Unable to verify your payment.');
        if (!active) return;
        if (data.state === 'COMPLETED') { try { window.localStorage.removeItem('jumping-in-cart'); } catch {} setPaymentInfo({paidAmount:Number(data.paidAmount||0),totalAmount:Number(data.totalAmount||0),balanceAmount:Number(data.balanceAmount||0)}); setState('COMPLETED'); return; }
        if (data.state === 'FAILED') { setState('FAILED'); return; }
        setState('PENDING');
        if (attempts < 4) window.setTimeout(verify, 2500);
      } catch (error) {
        if (!active) return;
        setState('ERROR');
        setMessage(error instanceof Error ? error.message : 'Please contact our booking team.');
      }
    }
    if (orderId) verify(); else { setState('ERROR'); setMessage('The payment reference is missing.'); }
    return () => { active = false; };
  }, [orderId]);

  const titles = { checking: 'Verifying your payment', COMPLETED: 'Payment successful', PENDING: 'Payment is processing', FAILED: 'Payment not completed', ERROR: 'We could not verify this payment' };
  return <main className="payment-result-page"><section className="payment-result-card">
    <p className="kicker">JUMPING.IN · SECURE CHECKOUT</p>
    <h1>{titles[state]}</h1>
    {state === 'checking' && <p>Please wait while we confirm your payment with PhonePe. Do not close this page.</p>}
    {state === 'COMPLETED' && <><p>{paymentInfo && paymentInfo.paidAmount >= paymentInfo.totalAmount ? 'Your full payment has been verified.' : 'Your advance payment has been verified.'} Your booking request is recorded. Our team will contact you to confirm activity availability and final arrangements.</p>{paymentInfo&&<div className="payment-success-breakdown"><div><span>Booking total</span><strong>{money(paymentInfo.totalAmount)}</strong></div><div><span>Paid online</span><strong>{money(paymentInfo.paidAmount)}</strong></div><div><span>Balance payable at the activity location</span><strong>{money(paymentInfo.balanceAmount)}</strong></div></div>}<strong>Order reference: {orderId}</strong><p className="payment-result-small">Keep this reference for your records.</p></>}
    {state === 'PENDING' && <><p>PhonePe has not confirmed the final status yet. Please wait briefly or refresh this page. Do not make another payment while this one is pending.</p><strong>Order reference: {orderId}</strong><button onClick={() => window.location.reload()}>Check payment again</button></>}
    {state === 'FAILED' && <><p>The payment was not completed. You can return to your cart and try again.</p><strong>Order reference: {orderId}</strong><Link className="payment-result-button" href="/cart">Return to cart</Link></>}
    {state === 'ERROR' && <><p>{message}</p><strong>Order reference: {orderId || 'Not available'}</strong><button onClick={() => window.location.reload()}>Try verification again</button></>}
    <Link href="/" className="payment-home-link">Back to Jumping.in</Link>
  </section></main>;
}

export default function PaymentReturnPage() {
  return <Suspense fallback={<main className="payment-result-page"><section className="payment-result-card"><h1>Verifying your payment…</h1></section></main>}><PaymentReturnContent /></Suspense>;
}
