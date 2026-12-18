import Image from 'next/image';
import Link from 'next/link';

const experiences = [
  { name: '230-Metre Bungee', price: '₹5,499', note: 'Video included', image: '/images/bungee-230m.webp', tag: 'THE BIG LEAP', href: '/experiences/230-metre-bungee-jump', number: '01', copy: 'For the ones who came all this way to do something extraordinary.' },
  { name: '55-Metre Bungee', price: '₹1,999', note: 'Free DSLR video', image: '/images/bungee-55m.webp', tag: 'YOUR FIRST LEAP', href: '/experiences/55-metre-bungee-jump', number: '02', copy: 'A first jump. A massive feeling. A story that stays with you.' },
];

const faqs = [
  ['How do I reserve my jump?', 'Choose your experience and send a booking request. Our booking team will contact you to confirm availability, participant details and the final booking terms. Your slot is not confirmed until you receive confirmation from our team.'],
  ['Is the video included?', 'The 230-metre experience includes a video. The 55-metre experience includes a free DSLR video, as listed with each package. Please confirm the exact deliverable with our team before payment.'],
  ['What should I wear?', 'Wear comfortable, secure clothing and follow the operating team’s instructions. The jump team will advise you about footwear, accessories and anything that must be removed before the activity.'],
  ['Are there age or weight limits?', 'Eligibility depends on the specific jump, equipment fit and the operating safety team’s assessment. Contact us before booking to confirm the current limits for your chosen experience.'],
];

export default function Home() {
  return <main>
    <header className="header">
      <Link href="/" className="brand"><Image src="/images/jumping-logo.webp" alt="Jumping.in" width={190} height={90} priority /></Link>
      <nav><a href="#experiences">Experiences</a><a href="#the-day">Your day</a><a href="#safety">Safety</a><a href="#faq">FAQs</a></nav>
      <Link className="header-cta" href="/book">Reserve your jump <span>↗</span></Link>
    </header>

    <section className="hero hero-banner" aria-label="Jumping.in bungee experiences in Rishikesh">
      <Image
        src="/images/jumping-home-hero.webp"
        alt="Illustrative scenic view of Rishikesh with the Ganga, temples and a bungee tower. The scene is a representative visualization and does not depict an actual existing tower or jump site."
        width={1536}
        height={512}
        priority
        sizes="100vw"
        className="hero-banner-image"
      />
      <Link href="#experiences" className="hero-banner-hotspot" aria-label="Explore bungee jump experiences" />
      <div className="hero-mobile-cta">
        <p>FEEL THE RUSH. <em>LIVE THE ADVENTURE.</em></p>
        <span>Two unforgettable bungee experiences in Rishikesh.</span>
        <Link href="#experiences" className="btn btn-orange">Explore jumps <b>↗</b></Link>
      </div>
    </section>

    <section className="intro-band"><p>NOT A CHECKLIST DESTINATION.</p><h2>A memory you can <em>feel.</em></h2><span>Leave the familiar behind. Take home a story worth telling.</span></section>

    <section className="experiences section" id="experiences">
      <div className="section-top"><div><p className="kicker">CHOOSE YOUR ALTITUDE <span>01 / EXPERIENCES</span></p><h2>Two ways to<br/><em>meet the moment.</em></h2></div><p className="section-lead">Pick the leap that feels right. We’ll help you with the details before your visit.</p></div>
      <div className="experience-grid">{experiences.map((item) => <article className="experience-card" key={item.number}>
        <Link href={item.href} className="experience-image"><Image src={item.image} alt={item.name + ' experience'} fill sizes="(max-width: 800px) 100vw, 50vw" priority={item.number === '01'} /><span className="experience-number">{item.number}</span><span className="image-tag">{item.tag}</span><span className="image-arrow">↗</span></Link>
        <div className="experience-info"><div><p className="kicker">BUNGEE JUMP · SHIVPURI</p><h3>{item.name}</h3><p>{item.copy}</p><strong className="included">✓ {item.note}</strong></div><div className="price-block"><small>PER PERSON</small><b>{item.price}</b><Link href={item.href}>View experience ↗</Link></div></div>
      </article>)}</div>
      <p className="price-note">Prices shown are indicative package prices. Availability and final terms are confirmed by our booking team.</p>
    </section>

    <section className="landscape-section"><div className="landscape-image"/><div className="landscape-copy"><p className="kicker">THE PLACE · SHIVPURI</p><h2>Where the<br/><em>mountains meet</em><br/>the river.</h2><p>Set in the Himalayan foothills near Rishikesh, Shivpuri brings together dramatic landscapes, the Ganga valley and the kind of open air that makes an adventure feel even bigger.</p><Link href="/book" className="under-link">Plan your visit ↗</Link></div></section>

    <section className="journey section" id="the-day"><div className="section-top"><div><p className="kicker">FROM ARRIVAL TO AFTERGLOW <span>02 / YOUR DAY</span></p><h2>Know what to<br/><em>expect.</em></h2></div><p className="section-lead">A clear journey makes it easier to enjoy the moment. The operating crew will guide you through each stage.</p></div>
      <div className="steps">{[['01','Arrive & register','Meet the team and complete the required participant details.'],['02','Eligibility & briefing','The operating team checks your suitability and explains the activity rules.'],['03','Gear & final checks','Follow the crew’s instructions while the required equipment is fitted and checked.'],['04','Take your leap','Proceed only when the authorised jump team gives clearance.'],['05','Your moment, captured','Your package includes the video stated on its experience page.']].map(s=><div className="step" key={s[0]}><span>{s[0]}</span><div><h3>{s[1]}</h3><p>{s[2]}</p></div></div>)}</div>
    </section>

    <section className="safety-section" id="safety"><div className="safety-photo"/><div className="safety-content"><p className="kicker">THE MOST IMPORTANT PART <span>03 / SAFETY</span></p><h2>Big thrills.<br/><em>Clear protocols.</em></h2><p>Your jump is operated by the on-site adventure team. Participant suitability, equipment procedures and permission to jump are determined by that team—not by an online booking form.</p><ul><li>Follow the full safety briefing and every instruction from jump personnel.</li><li>Disclose relevant medical conditions and previous major surgery before participating.</li><li>Eligibility and equipment fit must be assessed by the operating team.</li><li>Weather or site conditions may require a delay, reschedule or cancellation.</li></ul><Link href="/safety" className="under-link">Read the safety information ↗</Link><small>Final operating procedures and eligibility are subject to the operator’s current rules and on-site safety assessment.</small></div></section>

    <section className="trust-strip"><div><b>01</b><span>Two jump experiences</span></div><div><b>02</b><span>Clear package inclusions</span></div><div><b>03</b><span>Booking assistance</span></div><div><b>04</b><span>On-site safety assessment</span></div></section>

    <section className="faq section" id="faq"><div className="section-top"><div><p className="kicker">GOOD TO KNOW <span>04 / FAQs</span></p><h2>Before you<br/><em>take the leap.</em></h2></div><p className="section-lead">Have a question that isn’t covered here? Talk to our booking team directly.</p></div><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>

    <section className="final-cta"><div className="final-cta-image"/><div className="final-cta-copy"><p className="kicker">YOUR NEXT STORY STARTS HERE</p><h2>Ready to<br/><em>feel alive?</em></h2><Link href="/book" className="btn btn-orange">Request a booking <b>↗</b></Link></div></section>

    <footer className="footer"><div className="footer-main"><div><Image src="/images/jumping-logo.webp" alt="Jumping.in" width={175} height={85}/><p>Find your edge. Make the moment yours.</p></div><div><h4>EXPLORE</h4><Link href="/experiences/230-metre-bungee-jump">230-Metre Bungee</Link><Link href="/experiences/55-metre-bungee-jump">55-Metre Bungee</Link><Link href="/safety">Safety information</Link><Link href="/book">Booking request</Link></div><div><h4>GET IN TOUCH</h4><a href="tel:+917889587969">+91 78895 87969</a><a href="mailto:indiajumping.in@gmail.com">indiajumping.in@gmail.com</a><span>Shivpuri, Rishikesh, Uttarakhand</span><a href="https://wa.me/917889587969" target="_blank" rel="noreferrer">WhatsApp us ↗</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} JUMPING.IN</span><span>BOOKING IS SUBJECT TO OPERATOR CONFIRMATION</span><span>RISHIKESH · INDIA</span></div></footer>
  </main>;
}
