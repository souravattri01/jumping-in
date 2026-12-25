import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'River Rafting in Rishikesh: 12 KM, 16 KM & 26 KM Routes',
  description: 'Plan river rafting in Rishikesh on the Ganga. Compare 12 km Brahmpuri, 16 km Shivpuri and 26 km Marine Drive routes, inclusions and booking details.',
  alternates: { canonical: 'https://www.jumping.co.in/guides/river-rafting-in-rishikesh' },
};

const faqs = [
  { question: 'Which river is used for rafting in Rishikesh?', answer: 'The rafting experiences listed on Jumping.in take place on the Ganga in the Rishikesh area.' },
  { question: 'What rafting distances are available?', answer: 'Jumping.in lists 12 km, 16 km and 26 km routes, with starting points at Brahmpuri, Shivpuri and Marine Drive respectively. All listed routes finish at Neem Beach.' },
  { question: 'What is included in the rafting experience?', answer: 'The listed inclusions include rafting equipment, safety briefing and guide support. Certain packages also describe drone and DSLR video coverage and guest facilities. Confirm current inclusions with the booking team.' },
  { question: 'Can rafting be affected by weather or river conditions?', answer: 'Yes. Rafting depends on river conditions, weather, participant suitability and the operating team’s safety decision.' },
  { question: 'How do I book river rafting in Rishikesh?', answer: 'Choose a route, send your preferred date and participant details through the booking enquiry, and wait for the team to confirm availability and final terms.' },
];

export default function RaftingGuidePage() {
  return <main className="product-page">
    <JsonLd data={{'@context':'https://schema.org','@type':'Article','headline':'River Rafting in Rishikesh: Route and Booking Guide','description':'Compare Ganga rafting routes and practical booking information for Rishikesh.','mainEntityOfPage':'https://www.jumping.co.in/guides/river-rafting-in-rishikesh','publisher':{'@id':'https://www.jumping.co.in/#organization'}}} />
    <JsonLd data={{'@context':'https://schema.org','@type':'FAQPage','mainEntity':faqs.map(f=>({'@type':'Question','name':f.question,'acceptedAnswer':{'@type':'Answer','text':f.answer}}))}} />
    <header className="site-header"><Link href="/" className="wordmark">Jumping.in</Link><nav><Link href="/experiences/rafting">Rafting routes</Link><Link href="/experiences/55-metre-bungee-jump">Bungee</Link><Link href="/safety">Safety</Link></nav></header>
    <section className="product-intro"><div className="product-breadcrumb"><Link href="/">HOME</Link><span>/</span><strong>RIVER RAFTING GUIDE</strong></div><p className="kicker">THE GANGA · RISHIKESH · UTTARAKHAND</p><h1>River Rafting<br/><em>in Rishikesh.</em></h1><p className="product-lead">Compare Ganga rafting routes from Brahmpuri, Shivpuri and Marine Drive, and understand what to confirm before booking your Rishikesh river adventure.</p></section>
    <section className="product-description"><div className="description-main">
      <p className="kicker">YOUR RISHIKESH RAFTING GUIDE</p><h2>Choose a Ganga rafting route</h2>
      <p>River rafting in Rishikesh is planned around different stretches of the Ganga. The right route depends on the distance you want to cover, your preferred starting point, participant eligibility and the day's river conditions. Compare the route details before sending a booking enquiry.</p>
      <article className="eligibility-card"><h3>12 km rafting: Brahmpuri to Neem Beach</h3><p>A shorter route option listed by Jumping.in, starting at Brahmpuri and finishing at Neem Beach.</p><Link href="/experiences/rafting/12-km">View 12 km rafting details →</Link></article>
      <article className="eligibility-card"><h3>16 km rafting: Shivpuri to Neem Beach</h3><p>A popular mid-distance option listed from Shivpuri to Neem Beach. Check the current meeting point and operating conditions before travel.</p><Link href="/experiences/rafting/16-km">View 16 km rafting details →</Link></article>
      <article className="eligibility-card"><h3>26 km rafting: Marine Drive to Neem Beach</h3><p>The longest of the three listed route options, starting at Marine Drive and finishing at Neem Beach.</p><Link href="/experiences/rafting/26-km">View 26 km rafting details →</Link></article>
      <h2>What to check before river rafting</h2>
      <ul><li><b>Route and distance:</b> confirm the starting point, finishing point and route length.</li><li><b>Participant eligibility:</b> ask about age, fitness and any medical restrictions before booking.</li><li><b>Equipment and briefing:</b> confirm the included safety equipment and attend the full guide briefing.</li><li><b>River and weather conditions:</b> the operator may change or stop trips when conditions are unsuitable.</li><li><b>Transport and meeting point:</b> confirm where to report and whether transfers are included.</li><li><b>Video coverage:</b> ask whether drone and DSLR coverage is included and whether weather or operating restrictions apply.</li></ul>
      <h2>Rafting with drone and DSLR memories</h2><p>Jumping.in lists cinematic drone and DSLR coverage on its rafting experiences. Aerial filming is subject to weather, local permissions and the operating team's decision. Confirm the exact deliverables and delivery time with the booking team.</p>
      <h2>How to book river rafting in Rishikesh</h2><ol><li>Compare the 12 km, 16 km and 26 km route pages.</li><li>Review the listed inclusions, price and participant requirements.</li><li>Send your preferred date and group details.</li><li>Wait for confirmation of the route, reporting point, river conditions and final booking terms.</li></ol>
      <div className="safety-callout"><strong>River conditions come first.</strong><p>Rafting operation depends on weather, water levels, participant suitability and the guide's safety decision. Follow all instructions during the trip.</p><Link href="/safety">Read safety information →</Link></div>
      <h2>Frequently asked questions</h2><div className="product-faqs">{faqs.map(f=><details key={f.question}><summary>{f.question}<span>+</span></summary><p>{f.answer}</p></details>)}</div>
    </div><aside className="description-aside"><span className="kicker">CHOOSE YOUR ROUTE</span><h3>Explore Ganga rafting</h3><p>Compare the available route distances and starting points.</p><Link href="/experiences/rafting/12-km">12 km · Brahmpuri</Link><Link href="/experiences/rafting/16-km">16 km · Shivpuri</Link><Link href="/experiences/rafting/26-km">26 km · Marine Drive</Link></aside></section>
  </main>;
}
