import Image from 'next/image';
import Link from 'next/link';
import ExperienceChooser from './components/ExperienceChooser';
import ReelGallery from './components/ReelGallery';
import RaftingVideo from './components/RaftingVideo';

export const metadata = { alternates: { canonical: 'https://www.jumping.co.in/' } };

const experiences = [
  { number:'01', name:'India’s Highest Bungee Jump', price:'₹5,499', actualPrice:'₹6,500', discount:'15%', note:'Video included', image:'/images/IMG_6448%20(1).PNG', tag:'THE BIG LEAP · 230 METRES', href:'/experiences/230-metre-bungee-jump', copy:'Take on a 230-metre leap in Shivpuri, Rishikesh.' },
  { number:'02', name:'Bungee Jumping in Rishikesh', price:'₹2,200', actualPrice:'₹3,000', discount:'27%', note:'Free DSLR video · Water splash option', image:'/images/IMG_6210.JPEG', tag:'THE RISHIKESH LEAP · 55 METRES', href:'/experiences/55-metre-bungee-jump', copy:'A 55-metre bungee jump in Rishikesh with a free DSLR video and water-splash option.' },
  { number:'03', name:'Freestyle Bungee Jumping', price:'₹1,999', actualPrice:'₹2,500', discount:'20%', note:'Free drone video included', image:'/images/IMG_6209%20(1).JPEG', tag:'FREESTYLE · 160 FEET', href:'/experiences/freestyle-bungee-jump', copy:'A 160-foot freestyle leap with room to make the moment your own.' },
];
const faqs = [
 ['How do I reserve my jump?','Choose an experience and send a booking request. Our team will contact you to confirm availability, participant details and the final booking terms. Your slot is not confirmed until you receive confirmation.'],
 ['Is a video included?','The 230-metre package includes a video. Bungee Jumping in Rishikesh includes a free DSLR video. Solo and couple packages are available.'],
 ['Are there age or weight limits?','For Bungee Jumping in Rishikesh, the stated minimum age is 12 years. Solo participants must weigh 40–120 kg. Tandem participation is listed up to 180 kg with harness. Final approval rests with the on-site safety team.'],
 ['What is included with Bungee Jumping in Rishikesh?','The package includes a free DSLR video. A water-splash jump option is available. Airbag safety is part of the experience information supplied by the operator. Confirm the exact package inclusions with the booking team.'],
 ['What are the solo and couple prices?','The listed prices are ₹2,200 for solo and ₹3,999 for a couple. Final booking terms are confirmed by the team.'],
 ['When does the activity operate?','The stated operating hours are 10:00 AM to 9:00 PM, subject to operator confirmation and site conditions.'],
 ['Can weather affect my jump?','Yes. The operating team may pause or reschedule an activity if weather or site conditions are unsuitable. The operator’s current policy will apply.'],
];
function Wordmark(){return <Link href="/" className="wordmark" aria-label="Jumping.in home"><Image src="/images/jumping-logo.webp" alt="Jumping.in" width={180} height={52} priority className="brand-logo"/></Link>}
function Header(){return <header className="site-header"><Wordmark/><nav aria-label="Main navigation"><a href="#experiences">Experiences</a><a href="#journey">Your day</a><a href="#safety">Safety</a><a href="#faq">FAQs</a></nav><Link href="/cart" className="header-cart-icon" aria-label="Open shopping cart" title="Cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg></Link></header>}
function Footer(){return <footer className="site-footer"><div className="footer-top"><div><Wordmark/><p>Find your edge. Make the moment yours.</p></div><div><span className="footer-label">EXPLORE</span><Link href="/experiences/230-metre-bungee-jump">India’s Highest Bungee Jump</Link><Link href="/experiences/55-metre-bungee-jump">Bungee Jumping in Rishikesh</Link><Link href="/guides/bungee-jumping-in-rishikesh">Bungee jumping in Rishikesh guide</Link><Link href="/guides/river-rafting-in-rishikesh">River rafting in Rishikesh guide</Link><Link href="/safety">Safety information</Link><Link href="/book">Booking request</Link><Link href="/terms">Terms &amp; Conditions</Link></div><div><span className="footer-label">GET IN TOUCH</span><a href="tel:+917889587969">+91 78895 87969</a><a href="mailto:indiajumping.in@gmail.com">indiajumping.in@gmail.com</a><a href="https://wa.me/917889587969" target="_blank" rel="noreferrer">WhatsApp </a><span>Shivpuri, Rishikesh, Uttarakhand</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} JUMPING.IN</span><span>BOOKING SUBJECT TO OPERATOR CONFIRMATION</span><span>RISHIKESH · INDIA</span></div></footer>}
export default function Home(){return <main className="home-page"><Header/>
<section className="home-hero"><Image src="/images/Rishikesh%20Golden%20Hour%20with%20Bungee%20Tower.png" alt="Illustrative golden-hour scenic visualization of Rishikesh with the Ganga, temples and a bungee tower. The tower and exact location shown are not an existing site." fill priority sizes="100vw" className="home-hero-image"/><div className="hero-shade"/><div className="hero-copy"><span className="eyebrow">RISHIKESH · UTTARAKHAND</span><h1>Bungee Jumping<br/><em>in Rishikesh.</em></h1><p>Compare bungee jumping experiences, river rafting routes and adventure combos in Rishikesh. Explore packages and plan your trip with Jumping.in.</p><ExperienceChooser/></div><span className="hero-disclaimer">SCENIC VISUALIZATION · ILLUSTRATIVE IMAGE</span></section>

<section className="product-categories" aria-label="Shop adventure categories">
  <div className="product-categories-heading"><span className="eyebrow">EXPLORE BY CATEGORY</span><p>Choose your kind of adventure</p></div>
  <div className="product-category-grid">
    <Link className="product-category-card" href="#experiences"><span className="product-category-icon"><Image src="/images/Rusty%20Bungee%20Jump%20Icon.png" alt="" width={46} height={46} /></span><span><strong>Bungee</strong><small>Choose your jump</small></span></Link>
    <Link className="product-category-card" href="/experiences/rafting"><span className="product-category-icon"><Image src="/images/Rafting%20Adventure%20Icon.png" alt="" width={46} height={46} /></span><span><strong>Rafting</strong><small>Choose your river route</small></span></Link>
    <Link className="product-category-card" href="/experiences/bungee-rafting-combo"><span className="product-category-icon"><Image src="/images/Bungee%20Jumping%20and%20Rafting%20Icon.png" alt="" width={46} height={46} /></span><span><strong>Bungee + Rafting</strong><small>Get both in one combo</small></span></Link>
  </div>
</section>
<Link href="/experiences/freestyle-bungee-jump" className="freestyle-promo" aria-label="Explore Freestyle Bungee Jumping at ₹1,999">
  <span className="freestyle-promo-image">
    <Image src="/images/IMG_6209%20(1).JPEG" alt="Freestyle bungee jumper at the Rishikesh jump platform" fill sizes="(max-width:760px) 34vw, 260px" />
  </span>
  <span className="freestyle-promo-copy">
    <span className="eyebrow">160-FOOT FREESTYLE BUNGEE · LIMITED-TIME OFFER</span>
    <span className="freestyle-promo-headline"><strong>BUNGEE JUMPING</strong><span>at just <em>₹1,999</em></span></span>
    <span className="freestyle-promo-subline"><strong>SAVE ₹501</strong><span> · Free drone video included</span></span>
  </span>
  <span className="freestyle-promo-offer">
    <span>INTRODUCTORY OFFER</span>
    <strong>₹1,999</strong>
    <del>₹2,500</del>
    <span className="freestyle-promo-link">Explore jump <span>↗</span></span>
  </span>
</Link>
<section className="experience-section" id="experiences"><div className="section-heading"><div><span className="eyebrow">PICK YOUR EXPERIENCE</span><h2>Make it a moment<br/>worth remembering.</h2></div><p>Choose the jump that feels right. Our team will help you with the details before your visit.</p></div><div className="experience-list">{experiences.map(item=><article className="experience-card" key={item.number}><Link href={item.href} className="feature-photo"><Image src={item.image} alt={item.name} fill sizes="(max-width: 760px) 100vw, 50vw"/><span className="feature-tag">{item.tag}</span><span className="save-tag">EXPERIENCE {item.number}</span></Link><div className="feature-detail"><div className="feature-title"><div><h3>{item.name}</h3><p>{item.copy}</p></div>{item.price && <div className="offer-price"><span className="offer-discount">{item.discount} OFF</span><div><del>{item.actualPrice}</del><strong>{item.price}</strong></div></div>}</div><div className="feature-bottom"><span>✓ {item.note}</span><div className="product-card-actions"><Link href={item.href} className="product-details-link">View details <span>↗</span></Link><Link href={item.href} className="product-book-cta product-card-book-button">BOOK NOW <span>↗</span></Link></div></div></div></article>)}</div><p className="price-disclaimer">Prices are indicative package prices. Final terms and activity availability are confirmed by the booking team.</p></section>
<section className="premium-rafting-section" id="rafting" aria-labelledby="premium-rafting-title">
  <div className="premium-rafting-grid">
    <div className="premium-rafting-film">
      <RaftingVideo />
    </div>
    <div className="premium-rafting-content">
      <div className="premium-rafting-heading">
        <span className="eyebrow">ON THE GANGA · RISHIKESH</span>
        <h2 id="premium-rafting-title">Premium River Rafting<br/><em>with Drone &amp; DSLR Video.</em></h2>
        <p>Experience the Ganga with professional rafting support and cinematic coverage from the river and the air. Take home a complete cinematic video and a reel of your adventure.</p>
        <div className="premium-rafting-proof"><span>DRONE VIDEO</span><i></i><span>DSLR PHOTOGRAPHY &amp; VIDEO</span><i></i><span>SAFETY-LED SUPPORT</span></div>
      </div>
      <div className="premium-rafting-routes">
        {[{number:'01',name:'12 KM Rafting',route:'Brahmpuri → Neem Beach',price:'₹1,190',image:'/images/12km .png',href:'/experiences/rafting/12-km'},{number:'02',name:'16 KM Rafting',route:'Shivpuri → Neem Beach',price:'₹1,490',image:'/images/16 km.png',href:'/experiences/rafting/16-km'},{number:'03',name:'26 KM Rafting',route:'Marine Drive → Neem Beach',price:'₹2,390',image:'/images/26km.png',href:'/experiences/rafting/26-km'}].map(item=><article className="premium-rafting-card" key={item.number}>
          <Link href={item.href} className="premium-rafting-card-image"><Image src={item.image} alt={item.name+' in Rishikesh'} fill sizes="(max-width: 760px) 45vw, 18vw"/><span>{item.number}</span></Link>
          <div className="premium-rafting-card-body"><h3>{item.name}</h3><p>{item.route}</p><div className="premium-rafting-card-bottom"><strong>{item.price}</strong><div className="product-card-actions"><Link href={item.href} className="product-details-link">View details <span>↗</span></Link><Link href={item.href} className="product-book-cta product-card-book-button">BOOK NOW <span>↗</span></Link></div></div></div>
        </article>)}
      </div>
      <p className="premium-rafting-note">Rafting packages include professional on-river guidance and certified rafting equipment. Drone and DSLR coverage is subject to weather and operating conditions.</p>
    </div>
  </div>
</section>
<section className="combo-feature-section" id="combo-experience" aria-labelledby="combo-feature-title">
  <div className="combo-feature-image"><Image src="/images/Bungee%20Jumping%20and%20River%20Rafting%20Adventure.png" alt="Bungee jumping and river rafting adventure combo in Rishikesh" fill sizes="(max-width: 760px) 100vw, 52vw"/></div>
  <div className="combo-feature-copy"><span className="eyebrow">THE FULL-DAY ADVENTURE</span><p className="combo-feature-kicker">BUNGEE + RIVER RAFTING</p><h2 id="combo-feature-title">One day.<br/><em>Two big adventures.</em></h2><p>Pair a 55-metre bungee jump with 16 km of premium, safety-first river rafting in Rishikesh. Includes cinematic memories, certified rafting gear and thoughtful guest facilities.</p><div className="combo-feature-price"><strong>₹3,999</strong><span>Combo package</span></div><ul><li>55-metre bungee jump + 16 km rafting</li><li>One complete cinematic video + one cinematic reel</li><li>Drone and DSLR coverage of your rafting</li><li>Pick-up and drop-off from our office</li></ul><div className="combo-feature-actions"><Link className="primary-button" href="/experiences/bungee-rafting-combo">Explore the combo <span></span></Link><Link className="product-book-cta" href="/experiences/bungee-rafting-combo">Book now <span>↗</span></Link></div></div>
</section>
<section className="rishikesh-story" aria-label="The spirit of Rishikesh">
  <div className="rishikesh-story-art"><Image src="/images/Riverside%20Temple%20Aarti%20Panorama.png" alt="Riverside Ganga aarti and temple panorama in Rishikesh" fill sizes="(max-width: 760px) 100vw, 48vw" /></div>
  <div className="rishikesh-story-copy"><span className="eyebrow">BEYOND THE ADVENTURE · RISHIKESH</span><h2>The story of <em>Rishikesh.</em></h2><p>Where the Ganga flows, the mountains watch, and every day finds its own rhythm.</p></div>
</section>
<ReelGallery/>
<section className="place-strip"><div><span className="eyebrow">THE DESTINATION</span><h2>Rishikesh is calling.</h2><p>Set in the Himalayan foothills, Shivpuri brings together the Ganga valley, dramatic landscapes and the energy of Rishikesh.</p><Link className="text-link" href="/book">Plan your visit </Link></div><div className="place-photo"><Image src="/images/sahaj-1234-AVmvTyWVxKs-unsplash.jpg" alt="A visitor enjoying a peaceful moment beside the Ganga in Rishikesh, with the riverside temples and green hills behind her" fill sizes="(max-width: 760px) 100vw, 55vw" /></div></section>
<section className="journey-section briefing-section" id="journey"><div className="briefing-heading"><div><span className="eyebrow"><i className="briefing-diamond"/> THE JUMPING.IN EXPERIENCE</span><h2>Big leaps.<br/><em>Clear guidance.</em></h2></div><p>Everything you need to know before choosing your experience and planning your jump.</p></div><div className="briefing-grid">{[['01','TWO WAYS TO JUMP','Choose the experience that feels right: India’s Highest Bungee Jump or Bungee Jumping in Rishikesh.','','230M / 55M'],['02','VIDEO TO REMEMBER','A jump video is included with the 230-metre experience. Bungee Jumping in Rishikesh includes a free DSLR video and a water-splash option.','▣','VIDEO INCLUDED'],['03','BOOKING SUPPORT','Tell our team your preferred date. They will confirm availability and share the booking details.','','TEAM ASSISTED'],['04','RISHIKESH, INDIA','Your bungee experience is in Shivpuri, Rishikesh, Uttarakhand.','','SHIVPURI']].map(x=><article className="briefing-card" key={x[0]}><div className="briefing-card-top"><span className="briefing-index">{x[0]}</span><span className="briefing-meta">{x[4]}</span></div><span className="briefing-icon" aria-hidden="true">{x[3]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></section>
<section className="safety-band" id="safety"><div className="safety-image"><Image src="/images/IMG_6448%20(1).PNG" alt="Bungee jumping experience in Rishikesh" fill sizes="(max-width: 760px) 100vw, 50vw" /></div><div className="safety-copy"><span className="eyebrow">GOOD TO KNOW</span><h2>Adventure with<br/><em>clear guidance.</em></h2><p>Participant eligibility, equipment procedures and permission to jump are determined by the on-site operating team. Read the guidance before requesting your booking.</p><Link className="text-link" href="/safety">Read safety information </Link></div></section>
<section className="faq-section" id="faq"><div className="section-heading"><div><span className="eyebrow">NEED TO KNOW MORE?</span><h2>Frequently asked<br/>questions.</h2></div><p>Need more help? Our booking team is one message away.</p></div><div className="faq-items">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
<section className="closing-band"><span className="eyebrow">YOUR NEXT STORY STARTS HERE</span><h2>Ready when<br/>you <em>are.</em></h2><Link className="primary-button" href="/book">Reserve your jump <span></span></Link></section><section className="operator-partners" aria-labelledby="operator-partners-title">
  <div className="operator-partners-heading">
    <span className="eyebrow">THE PEOPLE BEHIND THE ADVENTURE</span>
    <h2 id="operator-partners-title">Our operating partners.</h2>
    <p>Meet the adventure operators behind the experiences featured on Jumping.in.</p>
  </div>
  <div className="operator-partners-logos">
    <div className="operator-partner">
      <div className="operator-partner-logo operator-partner-logo-drone">
        <Image src="/images/DRONE%20CRAFT%20LOGO%20PNGGG.png" alt="Drone Craft logo" width={360} height={160} />
      </div>
      <span>RAFTING &amp; CINEMATIC EXPERIENCES</span>
    </div>
    <div className="operator-partner">
      <div className="operator-partner-logo operator-partner-logo-thrill">
        <Image src="/images/Thrill%20Factory%20Logo.png" alt="The Shivpuri Thrill Factory logo" width={360} height={160} />
      </div>
      <span>ADVENTURE EXPERIENCES · SHIVPURI</span>
    </div>
  </div>
</section>
<a className="floating-whatsapp" href="https://wa.me/917889587969?text=Hello%20Jumping.in%2C%20I%20would%20like%20to%20know%20more%20about%20your%20adventure%20experiences." target="_blank" rel="noopener noreferrer" aria-label="Chat with Jumping.in on WhatsApp" title="Chat with us on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.03 3.2A12.55 12.55 0 0 0 5.25 22.2L3.5 28.6l6.55-1.72A12.58 12.58 0 1 0 16.03 3.2Zm0 22.9c-1.9 0-3.76-.5-5.4-1.46l-.39-.23-3.89 1.02 1.04-3.79-.25-.4a10.34 10.34 0 1 1 8.89 4.86Zm5.68-7.75c-.31-.16-1.84-.91-2.13-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-.99 1.23-.18.21-.36.23-.67.08-.31-.16-1.31-.48-2.49-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.61s1.13 3.03 1.29 3.24c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.51 1.8.65.76.24 1.45.2 2 .12.61-.09 1.84-.75 2.1-1.48.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37Z"/></svg></a><Footer/></main>}
