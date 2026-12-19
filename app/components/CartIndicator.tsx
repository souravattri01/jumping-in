'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const KEY = 'jumping-in-cart';
function readCount(){
  try {
    const items = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(items) ? items.reduce((sum,item)=>sum + Math.max(0,Number(item.quantity)||1),0) : 0;
  } catch { return 0; }
}
export default function CartIndicator(){
  const [count,setCount]=useState(0);
  useEffect(()=>{
    const sync=()=>setCount(readCount());
    sync();
    window.addEventListener('storage',sync);
    window.addEventListener('jumping-cart-updated',sync);
    return ()=>{window.removeEventListener('storage',sync);window.removeEventListener('jumping-cart-updated',sync)};
  },[]);
  return <Link href="/cart" className="header-cart-icon" aria-label={count ? `Shopping cart, ${count} items` : 'Shopping cart'}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1.25"/><circle cx="18" cy="20" r="1.25"/></svg>
    <span className="header-cart-count" aria-live="polite">{count}</span>
  </Link>;
}
