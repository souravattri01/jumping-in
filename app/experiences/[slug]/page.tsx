import Image from 'next/image';
import Link from 'next/link';
import AddToCart from '../../components/AddToCart';
import JsonLd from '../../components/JsonLd';

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const pages:Record<string,{title:string;description:string}>={
    '230-metre-bungee-jump':{title:"India's Highest Bungee Jump in India | Rishikesh Experience | Jumping.in",description:'Discover India’s Highest Bungee Jump experience listed by Jumping.in in Shivpuri, Rishikesh. Explore the 230-metre package details, video inclusion and booking enquiry.'},
    '55-metre-bungee-jump':{title:'Bungee Jumping in Rishikesh | Price & Booking | Jumping.in',description:'Looking for bungee jumping in Rishikesh? Explore the 55-metre jump in Shivpuri with free DSLR video, solo and couple packages, eligibility details and booking enquiry.'},
    'freestyle-bungee-jump':{title:'Freestyle Bungee Jumping in Rishikesh | Jumping.in',description:'Explore the 160-foot freestyle bungee jump in Shivpuri, Rishikesh, with drone video included.'},
  };
  const page=pages[slug];
  return page?{...page,alternates:{canonical:'https://www.jumping.co.in/experiences/'+slug}}:{title:'Bungee Jumping Experiences | Jumping.in'};
}

export default async function ExperiencePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const highest=slug==='230-metre-bungee-jump';
  const standard=slug==='55-metre-bungee-jump';
  const freestyle=slug==='freestyle-bungee-jump';
  if(!highest&&!standard&&!freestyle) return <main><section className="inner-hero"><h1>EXPERIENCE<br/><em>NOT FOUND</em></h1><Link href="/">Return home </Link></section></main>;

  const title=highest?"India's Highest Bungee Jump":freestyle?'Freestyle Bungee Jumping':'Bungee Jumping in Rishikesh';
  const image=highest?'/images/IMG_6448%20(1).PNG':freestyle?'/images/IMG_6209%20(1).JPEG':'/images/IMG_6210.JPEG';
  const inclusion=highest?'Jump video included':freestyle?'Free drone video included':'Free DSLR video included';

  const offers=highest?[{ '@type':'Offer',price:'5499',priceCurrency:'INR',url:'https://www.jumping.co.in/experiences/230-metre-bungee-jump',seller:{'@id':'https://www.jumping.co.in/#organization'} }]:freestyle?[{ '@type':'Offer',price:'1999',priceCurrency:'INR',url:'https://www.jumping.co.in/experiences/freestyle-bungee-jump',seller:{'@id':'https://www.jumping.co.in/#organization'} }]:[{ '@type':'Offer',name:'Solo',price:'2200',priceCurrency:'INR',url:'https://www.jumping.co.in/experiences/55-metre-bungee-jump',seller:{'@id':'https://www.jumping.co.in/#organization'} },{ '@type':'Offer',name:'Couple',price:'3999',priceCurrency:'INR',url:'https://www.jumping.co.in/experiences/55-metre-bungee-jump',seller:{'@id':'https://www.jumping.co.in/#organization'} }];
  return <main className="product-page">
    <JsonLd data={{'@context':'https://schema.org','@type':'Product','name':title,'description':highest?'230-metre bungee jumping experience in Shivpuri, Rishikesh. Video included.':freestyle?'160-foot freestyle bungee jumping experience in Shivpuri, Rishikesh, with drone video included.':'55-metre bungee jumping experience in Shivpuri, Rishikesh, with free DSLR video. Solo and couple packages.','image':'https://www.jumping.co.in'+image,'brand':{'@type':'Brand','name':'Jumping.in'},'category':'Adventure activity','offers':offers}} />
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Jumping.co.in home"><Image src="/images/jumping-logo.webp" alt="Jumping.in" width={180} height={52} className="brand-logo"/></Link>
      <nav><Link href="/#experiences">Experiences</Link><Link href="/safety">Safety</Link><Link href="/#faq">FAQs</Link></nav>
      <Link href="/cart" className="header-cart-icon" aria-label="Open shopping cart" title="Cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg></Link>
    </header>

    <section className="product-intro">
      <div className="product-breadcrumb"><Link href="/">HOME</Link><span>/</span><Link href="/#experiences">EXPERIENCES</Link><span>/</span><strong>{highest?'INDIA’S HIGHEST':'BUNGEE JUMPING'}</strong></div>
      <p className="kicker">SHIVPURI · RISHIKESH · UTTARAKHAND</p>
      <h1>{highest?<>India’s Highest<br/><em>Bungee Jump.</em></>:freestyle?<>Freestyle<br/><em>Bungee Jumping.</em></>:<>Bungee Jumping<br/><em>in Rishikesh.</em></>}</h1>
      <p className="product-lead">{highest?'Experience India’s Highest bungee jump in Rishikesh. The ultimate adventure destination to conquer fear!':freestyle?'Take a 160-foot leap with the freedom to move, pose and make the moment your own. Freestyle bungee in Shivpuri, Rishikesh, includes a free drone video.':'Take the leap in Shivpuri, Rishikesh. Experience a genuine 55-metre bungee jump with a free DSLR video, an optional water splash and an unforgettable view of the valley.'}</p>
    </section>

    <section className="product-main">
      <div className="product-visual">
        <div className="product-photo">
          <Image src={image} alt={highest?'Bungee jumping experience at the platform in Shivpuri, Rishikesh':freestyle?'Freestyle bungee jumping experience in Rishikesh':'Bungee jumping in Rishikesh with the jump platform and jumper over the valley'} fill priority sizes="(max-width:850px) 100vw, 62vw" style={{objectFit:'cover',objectPosition:'center'}}/>
        </div>
        <div className="photo-caption"><span>{highest?'THE LEAP OF A LIFETIME':freestyle?'160 FT · FREE DRONE VIDEO':'55 M · FREE DSLR VIDEO'}</span><span>RISHIKESH, INDIA</span></div>
      </div>
      <aside className="product-booking-card">
        <span className="booking-eyebrow">YOUR EXPERIENCE</span>
        <h2>{title}</h2>
        {highest ? <div className="product-price offer-price-detail"><span className="offer-discount">15% OFF</span><div><del>₹6,500</del><strong>₹5,499</strong><small> / person</small></div></div> : freestyle ? <div className="product-price offer-price-detail"><span className="offer-discount">20% OFF</span><div><del>₹2,500</del><strong>₹1,999</strong><small> / person</small></div></div> : <div className="product-price-pair"><div><small>SOLO · 27% OFF</small><del>₹3,000</del><strong>₹2,200</strong></div><div><small>COUPLE</small><strong>₹3,999</strong></div></div>}
        <div className="inclusion-line"><span>✓</span>{inclusion}</div>
        {highest&&<div className="product-facts"><div><small>JUMP HEIGHT</small><strong>230 metres</strong></div><div><small>AGE RANGE</small><strong>15–55 years</strong></div><div><small>MIN. WEIGHT</small><strong>40 kg</strong></div></div>}
        {standard&&<div className="product-facts"><div><small>JUMP HEIGHT</small><strong>55 metres (approximately 180 feet)</strong></div><div><small>MINIMUM AGE</small><strong>12+ years</strong></div><div><small>SOLO WEIGHT</small><strong>40–120 kg</strong></div><div><small>TANDEM WEIGHT</small><strong>Up to 180 kg with harness</strong></div></div>}
        {freestyle&&<div className="product-facts"><div><small>JUMP HEIGHT</small><strong>160 feet</strong></div><div><small>MINIMUM AGE</small><strong>12+ years</strong></div><div><small>WEIGHT RANGE</small><strong>40–100 kg with harness</strong></div><div><small>MINIMUM HEIGHT</small><strong>4.5 feet · harness fit required</strong></div></div>}
        {standard&&<div className="product-perks"><span>✓ Water-splash option available</span><span>✓ Airbag safety information supplied</span></div>}
        <p className="booking-disclaimer">Preferred dates are confirmed by the booking team. Participation is subject to operator approval, safety checks and site conditions.</p>
        {highest ? <AddToCart product={{id:'bungee-230',name:"230-Metre Bungee Jump",price:5499,detail:'Video included'}}/> : freestyle ? <AddToCart product={{id:'freestyle-bungee-160',name:'160-Foot Freestyle Bungee Jump',price:1999,detail:'Free drone video included'}}/> : <div className="cart-variant-actions"><AddToCart label="Bungee" product={{id:'bungee-55-solo',name:'55-Metre Bungee Jump — Solo',price:2200,detail:'Free DSLR video'}}/><AddToCart label="Couple Bungee" product={{id:'bungee-55-couple',name:'55-Metre Bungee Jump — Couple',price:3999,detail:'Free DSLR video · Couple package'}}/></div>}
        <p className="booking-secure-note">No live slot inventory · Booking confirmation by our team</p>
      </aside>
    </section>

    <section className="product-description">
      <div className="description-main">
        <p className="kicker">THE EXPERIENCE</p>
        <h2>{highest?'Take the leap. Make it unforgettable.':freestyle?'Make the air your playground.':'A 55 metres (approximately 180 ft) leap. A memory for life.'}</h2>
        <p>{highest?'Experience India’s Highest bungee jump in Rishikesh. Take on the leap in Shivpuri and take home a video of your jump.':freestyle?'Freestyle Bungee is a 160-foot jump designed to give you a more expressive mid-air experience. With a full-body harness, you can spread your arms, shape your pose and enjoy the feeling of flight in your own style. Take in the valley views and receive a free drone video to remember your jump.':'Admire the panoramic views of the surroundings as you take on a genuine 55-metre bungee jump in Shivpuri, Rishikesh. The package includes a free DSLR video, and a water-splash bungee option is available. Choose a solo jump or share the experience with a partner, subject to the operator’s approval and applicable safety requirements.'}</p>
        {freestyle ? <>
          <div className="eligibility-heading"><span className="kicker">THE FREESTYLE EXPERIENCE</span><h2>Your jump. Your style.</h2><p>Unlike a conventional straight-body bungee jump, this freestyle experience is designed to let participants express themselves in the air. Once fitted and cleared by the jump team, you can enjoy the drop with your own movement and pose, within the limits of the harness and the operator’s instructions.</p></div>
          <div className="eligibility-grid">
            <article className="eligibility-card"><span className="eligibility-number">01</span><h3>Jump details</h3><ul><li>Jump height: <b>160 feet</b>.</li><li>Full-body harness used for the activity.</li><li>Free drone video included in the package.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">02</span><h3>Age &amp; height</h3><ul><li>Minimum age: <b>12 years</b>.</li><li>Minimum participant height: <b>4.5 feet</b>.</li><li>Harness fit must be suitable and is checked by the operator.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">03</span><h3>Weight requirement</h3><ul><li>Minimum weight: <b>40 kg</b>.</li><li>Maximum weight: <b>100 kg with harness</b>.</li><li>Final eligibility is confirmed by the on-site team.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">04</span><h3>Before you jump</h3><ul><li>Attend the safety briefing and follow the jump master’s instructions.</li><li>Allow the team to fit and check your full-body harness.</li><li>Disclose relevant medical conditions before participating.</li><li>All jumps are subject to operator approval and site conditions.</li></ul></article>
          </div>
          <div className="safety-callout"><strong>Move freely, within the safety rules.</strong><p>Freestyle movements must always follow the jump master’s instructions and the operating team’s safety procedures. The operator makes the final decision on participant suitability.</p><Link href="/safety">Read full safety information </Link></div>
          <div className="product-faqs">
            <details><summary>How high is the freestyle bungee jump?<span>+</span></summary><p>The stated jump height is 160 feet.</p></details>
            <details><summary>Is a video included?<span>+</span></summary><p>Yes. A free drone video is included in the package.</p></details>
            <details><summary>What are the age and weight requirements?<span>+</span></summary><p>Minimum age is 12 years. Participant weight must be between 40 kg and 100 kg with harness, and minimum height is 4.5 feet. Harness fit and final eligibility are checked by the operator.</p></details>
            <details><summary>Where is the activity located?<span>+</span></summary><p>The activity is listed at Shivpuri, Rishikesh, Uttarakhand.</p></details>
          </div>
        </> : highest ? <>
          <div className="eligibility-heading"><span className="kicker">BEFORE YOU JUMP</span><h2>Bungee Jumping – Rules &amp; Eligibility Criteria</h2><p>Please read the eligibility criteria and safety guidelines carefully before participating. Final participation approval rests with the on-site safety team.</p></div>
          <div className="eligibility-grid">
            <article className="eligibility-card"><span className="eligibility-number">01</span><h3>Age criteria</h3><ul><li>Minimum age: <b>15 years</b>.</li><li>Maximum age: <b>55 years</b>.</li><li>Participation is subject to final approval by the safety team.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">02</span><h3>Weight criteria</h3><ul><li>Minimum body weight: <b>40 kg</b>.</li><li>Maximum weight: <b>As per site conditions</b>.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">03</span><h3>Medical &amp; health</h3><ul><li>BP, pulse rate and oxygen (SpO₂) levels will be checked before the jump.</li><li>Participants must be physically fit and medically suitable.</li><li>Disclose existing medical conditions before participating.</li><li>Inform the safety team about any major surgery in the past.</li><li>Hiding medical history or health information is strictly prohibited.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">04</span><h3>Safety guidelines</h3><ul><li>Follow instructions from trained jump masters and safety personnel.</li><li>The safety team’s eligibility decision is final.</li><li>Cooperate during the safety briefing and equipment checks.</li><li>Jumping is permitted only after all required safety procedures are complete.</li></ul></article>
          </div>
          <div className="safety-callout"><strong>Your safety comes first.</strong><p>Be open about your health, follow every instruction and wait for the team’s clearance before jumping.</p><Link href="/safety">Read full safety information </Link></div>
        </> : <>
          <div className="eligibility-heading"><span className="kicker">BEFORE YOU JUMP</span><h2>Rules, eligibility &amp; safety</h2><p>These are the activity details supplied for this experience. The on-site operator and safety team make the final decision on participant eligibility.</p></div>
          <div className="eligibility-grid">
            <article className="eligibility-card"><span className="eligibility-number">01</span><h3>Age requirement</h3><ul><li>Minimum age: <b>12 years</b>.</li><li>All participants require approval from the on-site safety team.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">02</span><h3>Weight categories</h3><ul><li>Solo: <b>minimum 40 kg and maximum 120 kg</b>.</li><li>Tandem: <b>maximum combined weight 180 kg with harness</b>.</li><li>Final suitability is confirmed by the operating team.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">03</span><h3>Safety checks</h3><ul><li>Attend the full safety briefing and follow the jump master’s instructions.</li><li>Staff will fit and check the required harness and safety equipment.</li><li>The jump rope is adjusted according to participant weight.</li><li>Inform the team about medical conditions or previous major surgery before participating.</li></ul></article>
            <article className="eligibility-card"><span className="eligibility-number">04</span><h3>Jump options &amp; timing</h3><ul><li>Water-splash bungee option is available.</li><li>Airbag safety is listed in the supplied activity details.</li><li>Stated operating hours: <b>9:00 AM–8:00 PM</b>.</li><li>Activity location: <b>Shivpuri, Rishikesh</b>.</li></ul></article>
          </div>
          <div className="safety-callout"><strong>Safety comes before the jump.</strong><p>Trained jump personnel provide guidance, equipment fitting and checks. Disclose all relevant health information and participate only after the safety team gives clearance. Safety procedures and operation remain subject to the actual operator’s current protocols and site conditions.</p><Link href="/safety">Read full safety information </Link></div>
          <div className="eligibility-heading"><span className="kicker">GOOD TO KNOW</span><h2>About the jump</h2><p>The activity information provided describes a platform developed with specialist input from the United Kingdom and operated by trained jump masters. Confirm current operator credentials, equipment standards and package inclusions with the booking team before making your reservation.</p></div>
          <div className="product-faqs">
            <details><summary>What is the height of the bungee jump?<span>+</span></summary><p>The supplied activity details state a genuine 55 metres (approximately 180 ft) jump platform.</p></details>
            <details><summary>Is a video included in the package?<span>+</span></summary><p>Yes. A free DSLR video is included as stated in the package details.</p></details>
            <details><summary>Is water-splash bungee available?<span>+</span></summary><p>Yes. A water-splash bungee option is listed as available. Confirm the option and any applicable conditions with the booking team.</p></details>
            <details><summary>What are the operating hours?<span>+</span></summary><p>The stated activity timing is between 9:00 AM and 8:00 PM, subject to operator confirmation and site conditions.</p></details>
            <details><summary>Where is the activity located?<span>+</span></summary><p>The activity location provided is Shivpuri, Rishikesh, Uttarakhand.</p></details>
            <details><summary>How do I book a solo or couple jump?<span>+</span></summary><p>Send a booking request and specify whether you are enquiring about the solo or couple package. The team will confirm the details, preferred date and booking terms.</p></details>
          </div>
        </>}
      </div>
      <aside className="description-aside"><span className="kicker">PLAN WITH CONFIDENCE</span><h3>Questions before you book?</h3><p>Our booking team can help with eligibility, preferred dates and the details of your jump.</p><Link href="/book">Talk to the booking team </Link><div className="aside-divider"/><span className="kicker">LOCATION</span><p>Shivpuri, Rishikesh<br/>Uttarakhand, India</p>{standard&&<><div className="aside-divider"/><span className="kicker">PACKAGE PRICES</span><p>Solo: ₹2,200<br/>Couple: ₹3,999</p></>}</aside>
    </section>
  </main>;
}
