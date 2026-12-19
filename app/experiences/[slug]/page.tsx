import Image from 'next/image';
import Link from 'next/link';

export default async function ExperiencePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const highest=slug==='230-metre-bungee-jump';
  const valid=highest||slug==='55-metre-bungee-jump';
  if(!valid) return <main><section className="inner-hero"><h1>EXPERIENCE<br/><em>NOT FOUND</em></h1><Link href="/">Return home ↗</Link></section></main>;

  const title=highest?"India's Highest Bungee Jump":'55-Metre Bungee Jump';
  const price=highest?'₹5,499':'₹1,999';
  const image=highest?'/images/IMG_6448%20(1).PNG':'/images/bungee-55m.webp';
  const inclusion=highest?'Video included':'Free DSLR video';

  return <main className="product-page">
    <header className="site-header">
      <Link href="/" className="wordmark">JUMPING<span>.</span><i>IN</i></Link>
      <nav><Link href="/#experiences">Experiences</Link><Link href="/safety">Safety</Link><Link href="/#faqs">FAQs</Link></nav>
      <Link className="header-book" href="/book">Request a jump <span>↗</span></Link>
    </header>

    <section className="product-intro">
      <div className="product-breadcrumb"><Link href="/">HOME</Link><span>/</span><Link href="/#experiences">EXPERIENCES</Link><span>/</span><strong>{highest?'230M BUNGEE':'55M BUNGEE'}</strong></div>
      <p className="kicker">SHIVPURI · RISHIKESH · UTTARAKHAND</p>
      <h1>{highest?<>India’s Highest<br/><em>Bungee Jump.</em></>:<>55-Metre<br/><em>Bungee Jump.</em></>}</h1>
      <p className="product-lead">{highest?'Experience India’s Highest bungee jump in Rishikesh. The ultimate adventure destination to conquer fear!':'A first leap. A lasting memory. Discover the 55-metre bungee experience in Rishikesh.'}</p>
    </section>

    <section className="product-main">
      <div className="product-visual">
        <div className="product-photo">
          <Image src={image} alt={highest?'Bungee jumping experience at Thrill Factory in Shivpuri, Rishikesh':'55-metre bungee jumping experience in Rishikesh'} fill priority sizes="(max-width:850px) 100vw, 62vw" style={{objectFit:'cover',objectPosition:'center'}}/>
        </div>
        <div className="photo-caption"><span>THE LEAP OF A LIFETIME</span><span>RISHIKESH, INDIA</span></div>
      </div>
      <aside className="product-booking-card">
        <span className="booking-eyebrow">YOUR EXPERIENCE</span>
        <h2>{title}</h2>
        <div className="product-price">{price}<small> / person</small></div>
        <div className="inclusion-line"><span>✓</span>{inclusion}</div>
        {highest&&<div className="product-facts"><div><small>JUMP HEIGHT</small><strong>230 metres</strong></div><div><small>AGE RANGE</small><strong>15–55 years</strong></div><div><small>MIN. WEIGHT</small><strong>40 kg</strong></div></div>}
        <p className="booking-disclaimer">Your preferred date is confirmed by the booking team. Participation is subject to operator approval and site conditions.</p>
        <Link className="product-book-cta" href={'/book?experience='+slug}>Request this jump <span>↗</span></Link>
        <p className="booking-secure-note">No live slot inventory · Booking confirmation by our team</p>
      </aside>
    </section>

    <section className="product-description">
      <div className="description-main">
        <p className="kicker">THE EXPERIENCE</p>
        <h2>{highest?'Take the leap. Make it unforgettable.':'Your first leap starts here.'}</h2>
        <p>{highest?'Experience India’s Highest bungee jump in Rishikesh. The ultimate adventure destination to conquer fear! Take on this 230-metre leap in Shivpuri and take home a video of your jump.':'Take on a 55-metre bungee experience in Shivpuri, Rishikesh. Your package includes a free DSLR video to relive the moment.'}</p>
        {highest ? <>
          <div className="eligibility-heading"><span className="kicker">BEFORE YOU JUMP</span><h2>Bungee Jumping – Rules &amp; Eligibility Criteria</h2><p>Please read the eligibility criteria and safety guidelines carefully before participating. Final participation approval rests with the on-site safety team.</p></div>
          <div className="eligibility-grid">
            <article className="eligibility-card"><span className="eligibility-number">01</span><h3>Age criteria</h3><ul><li>Minimum age: <b>15 years</b>.</li><li>Maximum age: <b>55 years</b>.</li><li>Participation is subject to final approval by the safety team.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">02</span><h3>Weight criteria</h3><ul><li>Minimum body weight: <b>40 kg</b>.</li><li>Maximum weight: <b>As per site conditions</b>.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">03</span><h3>Medical &amp; health</h3><ul><li>BP, pulse rate and oxygen (SpO₂) levels will be checked before the jump.</li><li>Participants must be physically fit and medically suitable.</li><li>Disclose existing medical conditions before participating.</li><li>Inform the safety team about any major surgery in the past.</li><li>Hiding medical history or health information is strictly prohibited.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">04</span><h3>Safety guidelines</h3><ul><li>Follow instructions from trained jump masters and safety personnel.</li><li>The safety team’s eligibility decision is final.</li><li>Cooperate during the safety briefing and equipment checks.</li><li>Jumping is permitted only after all required safety procedures are complete.</li></ul></article>
          </div>
          <div className="safety-callout"><strong>Your safety comes first.</strong><p>Be open about your health, follow every instruction and wait for the team’s clearance before jumping.</p><Link href="/safety">Read full safety information ↗</Link></div>
        </> : <>
          <div className="eligibility-heading"><span className="kicker">BEFORE YOU JUMP</span><h2>Eligibility &amp; safety</h2><p>Contact the booking team to confirm the current age, weight and medical eligibility requirements for this experience before booking.</p></div>
          <div className="safety-callout"><strong>Your safety comes first.</strong><p>Participants must complete registration, the safety briefing and all equipment checks. Follow the instructions of trained jump masters and on-site safety personnel at every stage.</p><Link href="/safety">Read full safety information ↗</Link></div>
        </>}
      </div>
      <aside className="description-aside"><span className="kicker">PLAN WITH CONFIDENCE</span><h3>Questions before you book?</h3><p>Our booking team can help with eligibility, preferred dates and the details of your jump.</p><Link href="/book">Talk to the booking team ↗</Link><div className="aside-divider"/><span className="kicker">LOCATION</span><p>Shivpuri, Rishikesh<br/>Uttarakhand, India</p></aside>
    </section>
  </main>;
}
