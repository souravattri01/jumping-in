import Image from 'next/image';
import Link from 'next/link';
import AddToCart from '../../components/AddToCart';
import JsonLd from '../../components/JsonLd';

export const metadata = {
  title: 'Bungee Jumping + 16 KM River Rafting Combo in Rishikesh | Jumping.in',
  description: 'Book a 55-metre bungee jump and 16 km river rafting combo in Rishikesh. Includes cinematic drone and DSLR coverage, certified rafting gear, transfers and guest facilities.',
  alternates: { canonical: 'https://www.jumping.co.in/experiences/bungee-rafting-combo' },
};

const groups = [
  { title: 'Adventure experiences', items: ['55-metre bungee jump', '16 km river rafting', 'Kayak safety support during rafting', 'Premium rafting experience with a strong focus on safety'] },
  { title: 'Cinematic memories', items: ['Drone and DSLR cinematic coverage of your rafting', 'One complete cinematic video', 'One cinematic reel'] },
  { title: 'Transportation', items: ['Pick-up and drop-off from our office'] },
  { title: 'Certified rafting gear', items: ['Certified rafting gear', 'Wetsuit', 'Sunglasses', 'Sunscreen', 'Crocs footwear'] },
  { title: 'Guest facilities & comfort', items: ['Welcome drink', 'Dedicated changing rooms', 'Secure lockers', 'Hot shower after rafting', 'Changing facilities after the adventure'] },
];

export default function ComboPage() {
  return <main className="product-page combo-page">
    <JsonLd data={{'@context':'https://schema.org','@type':'Product','name':'Bungee Jumping + 16 KM River Rafting Combo','description':'55-metre bungee jump and 16 km river rafting combo in Rishikesh, with cinematic coverage and guest facilities.','image':'https://www.jumping.co.in/images/Bungee%20Jumping%20and%20River%20Rafting%20Adventure.png','brand':{'@type':'Brand','name':'Jumping.in'},'category':'Adventure activity package','offers':{'@type':'Offer','price':'3999','priceCurrency':'INR','url':'https://www.jumping.co.in/experiences/bungee-rafting-combo','seller':{'@id':'https://www.jumping.co.in/#organization'}}}} />
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Jumping.co.in home"><Image src="/images/jumping-logo.webp" alt="Jumping.in" width={180} height={52} className="brand-logo"/></Link>
      <nav><Link href="/#experiences">Experiences</Link><Link href="/safety">Safety</Link><Link href="/#faq">FAQs</Link><Link href="/cart">Cart </Link></nav>
      <Link className="header-book" href="/book?experience=bungee-rafting-combo">Book the combo <span></span></Link>
    </header>
    <section className="product-intro">
      <div className="product-breadcrumb"><Link href="/">HOME</Link><span>/</span><strong>ADVENTURE COMBO</strong></div>
      <p className="kicker">SHIVPURI · RISHIKESH · UTTARAKHAND</p>
      <h1>Bungee + River<br/><em>Rafting Combo.</em></h1>
      <p className="product-lead">Two adventures in one unforgettable day. Take on a 55-metre bungee jump and 16 km of premium, safety-first river rafting in Rishikesh, with cinematic memories and guest comforts included.</p>
    </section>
    <section className="product-main combo-product-main">
      <div className="product-visual">
        <div className="product-photo"><Image src="/images/Bungee%20Jumping%20and%20River%20Rafting%20Adventure.png" alt="Bungee jumping and river rafting adventure combo in Rishikesh" fill priority sizes="(max-width:850px) 100vw, 62vw" style={{objectFit:'cover',objectPosition:'center'}}/></div>
        <div className="photo-caption"><span>TWO ADVENTURES · ONE DAY</span><span>RISHIKESH, INDIA</span></div>
      </div>
      <aside className="product-booking-card">
        <span className="booking-eyebrow">THE COMBO EXPERIENCE</span>
        <h2>Bungee Jumping + 16 KM River Rafting</h2>
        <div className="product-price">₹3,999<small> combo package</small></div>
        <div className="inclusion-line"><span>✓</span>One complete cinematic video + one cinematic reel</div>
        <div className="product-facts">
          <div><small>BUNGEE JUMP</small><strong>55 metres</strong></div>
          <div><small>RIVER RAFTING</small><strong>16 km</strong></div>
        </div>
        <p className="booking-disclaimer">The booking team will confirm the preferred date, activity availability, participant eligibility and final booking terms. Activities are subject to operator approval, safety procedures and site conditions.</p>
        <AddToCart product={{id:'bungee-rafting-combo',name:'Bungee + 16 KM River Rafting Combo',price:3999,detail:'55-metre bungee + 16 km rafting'}}/>
        <p className="booking-secure-note">Booking enquiry · Confirmation by our team</p>
      </aside>
    </section>
    <section className="product-description combo-description">
      <div className="description-main">
        <p className="kicker">WHAT'S INCLUDED</p>
        <h2>Everything for a full day of adventure.</h2>
        <p>Pair the thrill of a bungee jump with a premium rafting experience on the Ganga. From certified rafting gear to cinematic coverage and post-rafting facilities, the combo is designed to make the day comfortable as well as memorable.</p>
        <div className="combo-inclusions-grid">
          {groups.map((group,index)=><article className="eligibility-card combo-inclusion-card" key={group.title}><span className="eligibility-number">{String(index+1).padStart(2,'0')}</span><h3>{group.title}</h3><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></article>)}
        </div>
        <div className="eligibility-heading"><span className="kicker">YOUR ADVENTURE JOURNEY</span><h2>From first hello to the final splash.</h2></div>
        <div className="combo-journey-list">
          <article><b>01 · ARRIVE & GET WELCOMED</b><p>Meet at our office, enjoy a welcome drink and get ready for the day.</p></article>
          <article><b>02 · TAKE THE BUNGEE LEAP</b><p>Experience the thrill of a 55-metre bungee jump, subject to the operating team's safety clearance.</p></article>
          <article><b>03 · GEAR UP FOR THE RIVER</b><p>Get your certified rafting gear and safety briefing before heading to the river.</p></article>
          <article><b>04 · RAFT 16 KM</b><p>Enjoy the Ganga with kayak safety support and drone and DSLR cinematic coverage.</p></article>
          <article><b>05 · REFRESH & RELAX</b><p>Return for a hot shower and changing facilities before your drop-off.</p></article>
        </div>
        <div className="safety-callout"><strong>Premium rafting. Safety-led support.</strong><p>Rafting participants must follow the guide's briefing and on-river instructions. Activity operation is subject to river conditions, weather, participant suitability and the operating team's decisions.</p><Link href="/book?experience=bungee-rafting-combo">Enquire about the combo </Link></div>
      </div>
      <aside className="description-aside"><span className="kicker">COMBO PRICE</span><h3>₹3,999</h3><p>55-metre bungee jump + 16 km river rafting.</p><Link className="product-book-cta" href="/book?experience=bungee-rafting-combo">Request this combo </Link></aside>
    </section>
    <section className="closing-band"><span className="eyebrow">MAKE A DAY OF IT</span><h2>Ready for<br/><em>both?</em></h2><Link className="primary-button" href="/book?experience=bungee-rafting-combo">Request the combo <span></span></Link></section>
  </main>;
}
