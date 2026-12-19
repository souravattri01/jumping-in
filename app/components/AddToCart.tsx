'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export type CartProduct = { id:string; name:string; price:number; detail?:string; quantity?:number };

export default function AddToCart({product}:{product:CartProduct}) {
  const [added,setAdded]=useState(false);
  const router=useRouter();
  function add(){
    const key='jumping-in-cart';
    let cart:CartProduct[]=[];
    try{cart=JSON.parse(localStorage.getItem(key)||'[]')}catch{cart=[]}
    const existing=cart.find(item=>item.id===product.id);
    if(existing) existing.quantity=(existing.quantity ?? 1)+1;
    else cart.push({...product,quantity:1});
    localStorage.setItem(key,JSON.stringify(cart));
    window.dispatchEvent(new Event('jumping-cart-updated'));
    setAdded(true);
    router.push('/cart');
  }
  return <button type="button" className="product-book-cta add-cart-button" onClick={add}>{added?'Added to cart':'Add to cart'} <span>＋</span></button>;
}
